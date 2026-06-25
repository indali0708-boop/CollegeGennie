import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { findEligibleColleges } from "./src/database/sampleCutoffs";
import { StudentProfile, RecommendationResponse, SavedPrediction, ChatMessage } from "./src/types/index";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry and fallback checking
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (GEMINI_API_KEY && !GEMINI_API_KEY.includes("MY_GEMINI_API_KEY")) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("GoogleGenAI initialized successfully server-side.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. Operating in fallback/deterministic mode.");
}

// Local storage file for saved predictions
const SAVED_FILE = path.join(process.cwd(), "saved_predictions.json");

function readSavedPredictions(): SavedPrediction[] {
  try {
    if (fs.existsSync(SAVED_FILE)) {
      const data = fs.readFileSync(SAVED_FILE, "utf-8");
      return JSON.parse(data) as SavedPrediction[];
    }
  } catch (err) {
    console.error("Error reading saved predictions:", err);
  }
  return [];
}

function writeSavedPredictions(predictions: SavedPrediction[]) {
  try {
    fs.writeFileSync(SAVED_FILE, JSON.stringify(predictions, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing saved predictions:", err);
  }
}

// Robust content generation wrapper with exponential retry & automatic high-demand fallback
async function generateContentWithFallback(aiInstance: GoogleGenAI, params: {
  model: string;
  contents: any;
  config?: any;
}) {
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    attempts++;
    try {
      console.log(`Sending content generation request (Model: ${params.model}, Attempt: ${attempts}/${maxAttempts})...`);
      const response = await aiInstance.models.generateContent(params);
      return response;
    } catch (err: any) {
      const errStr = (err?.message || err?.toString() || "").toLowerCase();
      console.warn(`[Gemini API Warning] Attempt ${attempts} failed for model ${params.model}. Error:`, err?.message || err);

      const isHighDemandOrUnavailable = 
        errStr.includes("503") || 
        errStr.includes("unavailable") || 
        errStr.includes("high demand") || 
        errStr.includes("overloaded") || 
        errStr.includes("resource_exhausted") || 
        errStr.includes("429") ||
        errStr.includes("not_found");

      if (isHighDemandOrUnavailable) {
        if (params.model === "gemini-3.5-flash") {
          console.log("Detected high demand or model issue. Gracefully switching to fallback model 'gemini-3.1-flash-lite'.");
          params.model = "gemini-3.1-flash-lite";
          await new Promise((resolve) => setTimeout(resolve, 300));
          continue;
        } else if (params.model === "gemini-3.1-flash-lite") {
          console.log("Detected high demand or model issue. Gracefully switching to fallback model 'gemini-3.1-pro-preview'.");
          params.model = "gemini-3.1-pro-preview";
          await new Promise((resolve) => setTimeout(resolve, 350));
          continue;
        }
      }

      if (attempts < maxAttempts) {
        const delay = attempts * 500;
        console.log(`Waiting ${delay}ms before retrying campaign...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw err;
      }
    }
  }
  throw new Error("Content generation failed after retries.");
}

// ---------------------------------------------------------------------------
// API ENDPOINTS
// ---------------------------------------------------------------------------

// 1. Prediction Endpoint
app.post("/api/predict", async (req: Request, res: Response) => {
  const profile: StudentProfile = req.body;

  if (!profile.rank || isNaN(Number(profile.rank)) || Number(profile.rank) <= 0) {
    return res.status(400).json({ error: "Invalid entrance rank. Please provide a positive value." });
  }
  if (!profile.category || !profile.branch || !profile.state) {
    return res.status(400).json({ error: "Required fields are missing: category, branch, or state." });
  }

  // A. Fetch matched results from local database
  const rawResults = findEligibleColleges(
    profile.rank,
    profile.category,
    profile.branch,
    profile.state,
    profile.quota
  );

  // Filter Safe (>= 70%), Moderate (45%-70%), Dream (< 45%)
  const calculatedSafe = rawResults.filter((r) => r.chance === "Safe" || r.probability >= 70);
  const calculatedModerate = rawResults.filter((r) => r.chance === "Moderate" || (r.probability >= 40 && r.probability < 70));
  const calculatedDream = rawResults.filter((r) => r.chance === "Difficult" || r.probability < 40);

  // Authoritative matched recommendations where rank <= closingRank (max)
  const matchedRecommendations = rawResults
    .filter((r) => profile.rank <= r.max)
    .map((r) => ({
      collegeName: r.college.collegeName,
      branch: r.college.branch,
      chance: r.chance,
      probability: r.probability,
      expectedCutoffRange: r.expectedCutoffRange,
      reason: `Rank matches historical cutoff values of ${r.expectedCutoffRange} for category ${profile.category} in ${r.college.location}. Placements are around ${r.college.placements}.`,
      state: r.college.state,
      category: profile.category,
      closingRank: r.max,
      institutionType: r.college.institutionType || "State Government College"
    }));

  // Format a deterministic backup structured response in case Gemini is unavailable or errors out
  const fallbackResponse: RecommendationResponse = {
    topRecommendations: matchedRecommendations,
    categories: {
      safeColleges: calculatedSafe.slice(0, 3).map((r) => ({
        collegeName: r.college.collegeName,
        branch: r.college.branch,
        probability: r.probability
      })),
      moderateColleges: calculatedModerate.slice(0, 3).map((r) => ({
        collegeName: r.college.collegeName,
        branch: r.college.branch,
        probability: r.probability
      })),
      dreamColleges: calculatedDream.slice(0, 3).map((r) => ({
        collegeName: r.college.collegeName,
        branch: r.college.branch,
        probability: r.probability
      }))
    },
    alternativeBranches: [
      { branch: "Computer Science Engineering", reason: "Highest industry placement and demand.", averageProbability: Math.round(Math.max(5, calculatedModerate[0]?.probability || 50)) },
      { branch: "Artificial Intelligence", reason: "Excellent emerging track for analytics and tech.", averageProbability: Math.round(Math.max(5, calculatedModerate[1]?.probability || 45)) },
      { branch: "Electronics", reason: "Great middle-ground option with private & core sector roles.", averageProbability: Math.round(Math.max(5, rawResults[0]?.probability || 60)) }
    ],
    backupOptions: rawResults.slice(3, 6).map((r) => ({
      collegeName: r.college.collegeName,
      branch: r.college.branch,
      fees: r.college.fees
    })),
    personalizedAdvice: `Based on your Entrance Rank of ${profile.rank} and Category ${profile.category}, you are competitive for ${calculatedSafe.length > 0 ? "Safe options" : "Moderate fields"}. We suggest applying to Home State options to utilize state quotas and backing up with Tier 2 institutions.`
  };

  // If AI client is NOT configured, reply with fallback database analytics immediately
  if (!ai) {
    return res.json({ recommendations: fallbackResponse, aiUsed: false });
  }

  // B. AI Mode: Invoke Gemini to enrich prediction and perform expert admissions analysis
  try {
    const prompt = `
You are an expert college admissions counselor in India.
Analyze this student profile and historical cutoff trends computed from our database.

Student Profile:
- Rank: ${profile.rank}
- Category: ${profile.category}
- Branch Preference: ${profile.branch}
- Home State: ${profile.state}
- Gender Context: ${profile.gender || "Gender-Neutral"}
- Selection Quota: ${profile.quota || "Default (OS/HS mixed)"}

Baseline Matches Calculated by Local Engine:
- Matched Candidates: ${JSON.stringify(rawResults.slice(0, 10).map(c => ({
      college: c.college.collegeName,
      branch: c.college.branch,
      calculatedProbability: c.probability,
      chance: c.chance
    })))}

Please synthesize an elegant, highly analytical predicted plan. Categorize options into Safe, Moderate, and Dream. Provide alternative branches, backup strategies, and customized advice as a veteran college advisor.
`;

    const response = await generateContentWithFallback(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional admissions advisor with 20+ years of counseling expertise. Analyze candidates deeply, calculate competitive cutoff dynamics relative to Category seats, and format highly specific career outputs. You must return clean JSON that conforms strictly to the provided responseSchema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  collegeName: { type: Type.STRING, description: "Name of the college recommended" },
                  branch: { type: Type.STRING, description: "Engineering branch" },
                  chance: { type: Type.STRING, description: "Safe, Moderate, or Difficult" },
                  probability: { type: Type.INTEGER, description: "Admission chance percentage (1-100)" },
                  expectedCutoffRange: { type: Type.STRING, description: "Visual baseline range (e.g., '1500 - 3500')" },
                  reason: { type: Type.STRING, description: "Clear analytical reason for recommendation" }
                },
                required: ["collegeName", "branch", "chance", "probability", "expectedCutoffRange", "reason"]
              }
            },
            categories: {
              type: Type.OBJECT,
              properties: {
                safeColleges: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      collegeName: { type: Type.STRING },
                      branch: { type: Type.STRING },
                      probability: { type: Type.INTEGER }
                    },
                    required: ["collegeName", "branch", "probability"]
                  }
                },
                moderateColleges: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      collegeName: { type: Type.STRING },
                      branch: { type: Type.STRING },
                      probability: { type: Type.INTEGER }
                    },
                    required: ["collegeName", "branch", "probability"]
                  }
                },
                dreamColleges: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      collegeName: { type: Type.STRING },
                      branch: { type: Type.STRING },
                      probability: { type: Type.INTEGER }
                    },
                    required: ["collegeName", "branch", "probability"]
                  }
                }
              },
              required: ["safeColleges", "moderateColleges", "dreamColleges"]
            },
            alternativeBranches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  branch: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  averageProbability: { type: Type.INTEGER }
                },
                required: ["branch", "reason", "averageProbability"]
              }
            },
            backupOptions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  collegeName: { type: Type.STRING },
                  branch: { type: Type.STRING },
                  fees: { type: Type.STRING }
                },
                required: ["collegeName", "branch", "fees"]
              }
            },
            personalizedAdvice: { type: Type.STRING, description: "Full paragraph of personal guidance" }
          },
          required: [
            "topRecommendations",
            "categories",
            "alternativeBranches",
            "backupOptions",
            "personalizedAdvice"
          ]
        },
      }
    });

    const text = response.text;
    if (text) {
      const parsed: RecommendationResponse = JSON.parse(text);
      parsed.topRecommendations = matchedRecommendations;
      return res.json({ recommendations: parsed, aiUsed: true });
    } else {
      throw new Error("Empty text returned from Gemini API.");
    }
  } catch (err) {
    console.error("Gemini API error during prediction, serving fallback database results:", err);
    return res.json({ recommendations: fallbackResponse, aiUsed: false });
  }
});

// 2. Saved Predictions List
app.get("/api/saved", (req: Request, res: Response) => {
  const predictions = readSavedPredictions();
  predictions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json({ predictions });
});

// 3. Save a Prediction
app.post("/api/saved", (req: Request, res: Response) => {
  const newSave: SavedPrediction = req.body;
  if (!newSave.id || !newSave.profile || !newSave.recommendations) {
    return res.status(400).json({ error: "Missing required details to save prediction." });
  }

  const predictions = readSavedPredictions();
  // Prevent duplicates
  const filtered = predictions.filter((p) => p.id !== newSave.id);
  filtered.push(newSave);

  writeSavedPredictions(filtered);
  res.json({ success: true, predictions: filtered });
});

// 4. Delete a Prediction
app.delete("/api/saved/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const predictions = readSavedPredictions();
  const filtered = predictions.filter((p) => p.id !== id);

  writeSavedPredictions(filtered);
  res.json({ success: true, predictions: filtered });
});

// 5. Chat Advisor Endpoint
app.post("/api/chat", async (req: Request, res: Response) => {
  const { messages }: { messages: ChatMessage[] } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Messages list is required." });
  }

  const userQuestion = messages[messages.length - 1].content;

  if (!ai) {
    // Elegant dynamic local fallback messages simulating robust admission advisor
    let fallbackText = "";
    const lowerQuestion = userQuestion.toLowerCase();

    if (lowerQuestion.includes("placement") || lowerQuestion.includes("job") || lowerQuestion.includes("salary")) {
      fallbackText = "Top-tier colleges like IIT Bombay, IIT Delhi, and IIIT Hyderabad enjoy phenomenal averages ranging from 22-32 LPA for CSE/AI streams. NITs generally maintain averages between 14-22 LPA. Private Tier-2 options range from 8-15 LPA. To maximize placement success, prioritize building strong programming portfolios, web engineering, and active open-source contribution patterns rather than solely relying on campus reputation alone.";
    } else if (lowerQuestion.includes("cse") && (lowerQuestion.includes("ai") || lowerQuestion.includes("artificial"))) {
      fallbackText = "Choosing between Core Computer Science Engineering (CSE) and Artificial Intelligence (AI) depends on your long-term roadmap. Core CSE offers complete absolute flexibility across system databases, networks, compilations, and diverse software architectures. AI narrows focus immediately into machine statistics, deep reinforcement learning, data scaling, and neural structures. If you prefer keeping all developer pathways open, pick Core CSE. If you are deeply drawn to mathematical optimization and data logic, specializing in AI is perfect.";
    } else if (lowerQuestion.includes("mechanical") || lowerQuestion.includes("civil")) {
      fallbackText = "Mechanical and Civil Engineering remain vital pillars of infrastructure and product manufacturing. While starting tech industry salaries might dwarf core sector roles initially, areas like automation, computational fluid dynamics, EV battery grids, robotic structures, and green smart city planning offer outstanding, clean technical career trajectories. Many graduates also successfully bridge mechanical/civil concepts with high-demand software models.";
    } else if (lowerQuestion.includes("rank") || lowerQuestion.includes("cutoff") || lowerQuestion.includes("admit")) {
      fallbackText = "Admissions are strictly governed by historical cutoff limits from previous JoSAA/State counseling rounds. Category allocations (SC, ST, OBC, EWS) see relaxed thresholds compared to general ranks. Additionally, utilizing the 'Home State' quota can afford massive rank relaxed concessions at major local NITs. Enter your rank in our College Predictor tab to run a real-time matched simulation!";
    } else {
      fallbackText = `Thank you for asking! As an experienced admission counselor, I've analyzed your question. Engineering pathways are highly rewarding. Ensure you balance the institution's academic history, infrastructure fees, and regional placement options. Would you like me to compare specific colleges or outline a target curriculum plan for you?`;
    }

    return res.json({ reply: fallbackText, aiUsed: false });
  }

  try {
    // Prepare conversation thread
    // Format history for GoogleGenAI SDK
    // System instruction is set in the model configuration
    const response = await generateContentWithFallback(ai, {
      model: "gemini-3.5-flash",
      contents: [
        ...messages.slice(-5).map((m) => `${m.role === "user" ? "User" : "Counselor"}: ${m.content}`),
        `User: ${userQuestion}`
      ].join("\n"),
      config: {
        systemInstruction: "You are an elite, highly empathetic College Admissions & Career Counselor. Your goal is to guide students on branch selections (CSE vs AI, ECE vs Mechanical etc.), placement comparisons, choosing between prestige of a Tier 1 college with a lower branch vs a Tier 2 college with a higher branch, fees, state quotas, and career roadmaps. Keep responses thoroughly professional, encouraging, logically laid out, in bullet points, and strictly in English."
      }
    });

    const reply = response.text || "I was unable to formulate a response at this moment. Please try again.";
    res.json({ reply, aiUsed: true });
  } catch (err) {
    console.error("Gemini API error during chat, serving counselor fallback answer:", err);
    res.json({
      reply: "I apologize, our counseling server is experiencing high traffic. Please proceed with our structured guidelines, or ask about general branch placements, core engineering values, or IIT/NIT options which I can resolve instantly.",
      aiUsed: false
    });
  }
});

// ---------------------------------------------------------------------------
// STATIC AND DEV SERVER BOOTSTRAPPING
// ---------------------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Live update mode: Load Vite server as middleware
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Developer Vite server loaded as middleware.");
  } else {
    // Production Mode: Serve compiled frontend statics
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving compiled static assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ColleGenie full-stack server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
