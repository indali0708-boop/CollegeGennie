export interface StudentProfile {
  rank: number;
  category: "General" | "OBC" | "SC" | "ST" | "EWS";
  branch: string;
  state: string;
  gender?: string;
  quota?: string;
}

export interface CollegeCutoff {
  id: string;
  collegeName: string;
  branch: string;
  state: string;
  categoryCutoffs: Record<string, { aiMin: number; aiMax: number; hsMin: number; hsMax: number }>;
  location: string;
  tier: 1 | 2 | 3;
  placements: string;
  fees: string;
  institutionType?: string;
}

export interface RecommendationResponse {
  topRecommendations: Array<{
    collegeName: string;
    branch: string;
    chance: "Safe" | "Moderate" | "Difficult";
    probability: number; // percentage
    expectedCutoffRange: string;
    reason: string;
    state?: string;
    category?: string;
    closingRank?: number;
    institutionType?: string;
  }>;
  categories: {
    safeColleges: Array<{ collegeName: string; branch: string; probability: number }>;
    moderateColleges: Array<{ collegeName: string; branch: string; probability: number }>;
    dreamColleges: Array<{ collegeName: string; branch: string; probability: number }>;
  };
  alternativeBranches: Array<{
    branch: string;
    reason: string;
    averageProbability: number;
  }>;
  backupOptions: Array<{
    collegeName: string;
    branch: string;
    fees: string;
  }>;
  personalizedAdvice: string;
}

export interface SavedPrediction {
  id: string;
  date: string;
  profile: StudentProfile;
  recommendations: RecommendationResponse;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
