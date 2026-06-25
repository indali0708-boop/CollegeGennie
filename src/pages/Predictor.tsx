import React, { useState, useRef, useEffect } from "react";
import { Compass, Search, HelpCircle, Loader2, Sparkles, Filter, ChevronDown, Check, User, Activity } from "lucide-react";
import { StudentProfile, RecommendationResponse } from "../types";

interface PredictorProps {
  onResults: (res: RecommendationResponse, profile: StudentProfile) => void;
  setActiveTab: (tab: string) => void;
}

const CATEGORIES = ["General", "OBC", "SC", "ST", "EWS"] as const;

const BRANCH_OPTIONS = [
  "Computer Science Engineering",
  "Artificial Intelligence",
  "Information Technology",
  "Electronics",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
];

const STATE_OPTIONS = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function Predictor({ onResults, setActiveTab }: PredictorProps) {
  // Student Profile fields
  const [rank, setRank] = useState<string>("");
  const [category, setCategory] = useState<"General" | "OBC" | "SC" | "ST" | "EWS">("General");
  const [branch, setBranch] = useState<string>("Computer Science Engineering");
  const [state, setState] = useState<string>("Delhi");
  const [gender, setGender] = useState<string>("Gender-Neutral");
  const [quota, setQuota] = useState<string>("All India");

  // Search/Dropdown overlay control
  const [branchQuery, setBranchQuery] = useState("");
  const [branchOpen, setBranchOpen] = useState(false);
  const [stateQuery, setStateQuery] = useState("");
  const [stateOpen, setStateOpen] = useState(false);

  // Loading/Processing State
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const branchRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outer click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (branchRef.current && !branchRef.current.contains(e.target as Node)) {
        setBranchOpen(false);
      }
      if (stateRef.current && !stateRef.current.contains(e.target as Node)) {
        setStateOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Animate the loader steps for realistic feedback
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loading) {
      const messagesCount = 4;
      timer = setInterval(() => {
        setLoadingStep((prev) => (prev < messagesCount - 1 ? prev + 1 : prev));
      }, 1200);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(timer);
  }, [loading]);

  const filteredBranches = BRANCH_OPTIONS.filter((b) =>
    b.toLowerCase().includes(branchQuery.toLowerCase())
  );

  const filteredStates = STATE_OPTIONS.filter((s) =>
    s.toLowerCase().includes(stateQuery.toLowerCase())
  );

  // Submit Handler
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const numericRank = parseInt(rank, 10);
    if (!rank || isNaN(numericRank) || numericRank <= 0) {
      setError("Please specify a valid, positive rank integer.");
      return;
    }

    setLoading(true);

    try {
      const studentProfile: StudentProfile = {
        rank: numericRank,
        category,
        branch,
        state,
        gender,
        quota,
      };

      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentProfile),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || "Prediction request failed.");
      }

      const data = await res.json();
      
      // Delay slightly for full loader presentation
      setTimeout(() => {
        setLoading(false);
        onResults(data.recommendations, studentProfile);
        setActiveTab("results");
      }, 1500);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Network issue connecting with predicting database.");
      setLoading(false);
    }
  }

  // Visual text overlay for loader sequence
  const loadingMessages = [
    "Compiling entry rank across JoSAA indices...",
    "Querying category seat reserve algorithms...",
    "Injecting records into Gemini prediction models...",
    "Synthesizing customized alternative pathways...",
  ];

  if (loading) {
    return (
      <div id="predictor-loader-screen" className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl border border-slate-100 max-w-md w-full text-center space-y-6">
          <div className="relative flex justify-center">
            {/* Pulsing glow ring */}
            <div className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-indigo-100 animate-ping opacity-60" />
            <div className="h-16 w-16 rounded-full bg-indigo-600 flex items-center justify-center text-white relative">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-800">ColleGenie is active</h3>
            <p className="text-sm font-medium text-indigo-600 animate-pulse">
              {loadingMessages[loadingStep]}
            </p>
          </div>

          {/* Micro-Progress meter */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-1000 ease-out" 
              style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
            />
          </div>

          <div className="p-3 bg-indigo-50/50 rounded-xl">
            <p className="text-xs text-indigo-700 leading-relaxed italic">
              Our advanced full-stack engine utilizes localized cutoffs coupled with AI structures to avoid generic answers.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="predictor-form-page" className="max-w-4xl mx-auto px-4 py-12 animate-fade-in text-slate-800">
      
      {/* Header Overview */}
      <div className="text-center space-y-3 mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono bg-indigo-50 px-3 py-1 rounded-full">Predictive Modeling</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Predict Admission Chances</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed">
          Input your entrance metrics below. ColleGenie computes historical seat matrices, then directs Gemini AI to map alternative streams.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* Guide Sidebar */}
        <div className="md:col-span-4 bg-slate-900 text-white p-8 flex flex-col justify-between border-r border-slate-200">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-400" />
              <span className="font-bold text-sm tracking-widest uppercase text-slate-400">Guidelines</span>
            </div>

            <h3 className="font-bold text-xl leading-snug text-white">Predicting Admission Accurately</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Fulfill all standard student measurements. Ranks should reflect either your CRL or Category Rank as specified in your report card.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex gap-2.5 items-start">
                <div className="text-indigo-400 bg-slate-800 p-1.5 rounded-lg text-xs font-bold">1</div>
                <div>
                  <h4 className="text-xs font-bold">Searchable Branches</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Filter Computer Science, AI, and IT options dynamically.</p>
                </div>
              </div>
              <div className="flex gap-2.5 items-start">
                <div className="text-indigo-400 bg-slate-800 p-1.5 rounded-lg text-xs font-bold">2</div>
                <div>
                  <h4 className="text-xs font-bold">Seat Quota Allocations</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">All India is compared against local Home State reserves.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 mt-8 md:mt-0 text-[10px] text-slate-400 flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-500" />
            <span>AI Engine: gemini-2.5-flash</span>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} id="predictor-form" className="md:col-span-8 p-8 space-y-6 bg-white">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl flex items-center gap-2.5 animate-shake">
              <span className="rounded-full bg-rose-400 h-2 w-2 inline-block shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Rank Input */}
            <div className="space-y-1.5">
              <label htmlFor="student-rank" className="block text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center justify-between">
                <span>Entrance Rank / JEE Rank *</span>
                <HelpCircle className="h-3.5 w-3.5 text-slate-400 cursor-pointer" title="Enter CRL rank for highest precision" />
              </label>
              <input
                id="student-rank"
                type="number"
                min="1"
                placeholder="e.g. 1500"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold focus:bg-white focus:ring-2 focus:ring-[#4F46E5] focus:border-indigo-500 outline-none text-sm transition-all"
                required
              />
            </div>

            {/* Category Select */}
            <div className="space-y-1.5">
              <label htmlFor="student-category" className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                Category
              </label>
              <select
                id="student-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold focus:bg-white focus:ring-2 focus:ring-[#4F46E5] focus:border-indigo-500 outline-none text-sm transition-all"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Branch Searchable Dropdown */}
            <div className="space-y-1.5 relative" ref={branchRef}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                Preferred Stream/Branch
              </label>
              <div
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-100/50 text-sm font-bold transition-all"
                onClick={() => setBranchOpen(!branchOpen)}
              >
                <span className="truncate">{branch}</span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </div>

              {branchOpen && (
                <div className="absolute left-0 mt-1.5 z-20 w-full bg-white rounded-xl shadow-xl border border-slate-200 p-2 space-y-2 animate-fade-in">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search branches..."
                      value={branchQuery}
                      onChange={(e) => setBranchQuery(e.target.value)}
                      className="w-full bg-transparent focus:outline-none text-xs text-slate-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-0.5">
                    {filteredBranches.length > 0 ? (
                      filteredBranches.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="w-full text-left px-3 py-2 text-xs font-bold rounded-lg hover:bg-slate-50 flex items-center justify-between text-slate-700"
                          onClick={() => {
                            setBranch(item);
                            setBranchOpen(false);
                          }}
                        >
                          <span>{item}</span>
                          {branch === item && <Check className="h-3.5 w-3.5 text-indigo-600" />}
                        </button>
                      ))
                    ) : (
                      <p className="text-[11px] text-slate-400 text-center p-3">No matching branches found</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* State Searchable Dropdown */}
            <div className="space-y-1.5 relative" ref={stateRef}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                Home State (Dominic)
              </label>
              <div
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-100/50 text-sm font-bold transition-all"
                onClick={() => setStateOpen(!stateOpen)}
              >
                <span className="truncate">{state}</span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </div>

              {stateOpen && (
                <div className="absolute left-0 mt-1.5 z-20 w-full bg-white rounded-xl shadow-xl border border-slate-200 p-2 space-y-2 animate-fade-in">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search states..."
                      value={stateQuery}
                      onChange={(e) => setStateQuery(e.target.value)}
                      className="w-full bg-transparent focus:outline-none text-xs text-slate-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-0.5">
                    {filteredStates.length > 0 ? (
                      filteredStates.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="w-full text-left px-3 py-2 text-xs font-bold rounded-lg hover:bg-slate-50 flex items-center justify-between text-slate-700"
                          onClick={() => {
                            setState(item);
                            setStateOpen(false);
                          }}
                        >
                          <span>{item}</span>
                          {state === item && <Check className="h-3.5 w-3.5 text-indigo-600" />}
                        </button>
                      ))
                    ) : (
                      <p className="text-[11px] text-slate-400 text-center p-3">No matching states found</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Gender Select (Optional) */}
            <div className="space-y-1.5">
              <label htmlFor="student-gender" className="block text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center justify-between">
                <span>Gender (Optional)</span>
                <span className="text-[10px] text-[#4F46E5] lowercase bg-indigo-50 px-1.5 py-0.2 rounded font-sans font-bold">female supernumerary</span>
              </label>
              <select
                id="student-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold focus:bg-white focus:ring-2 focus:ring-[#4F46E5] focus:border-indigo-500 outline-none text-sm transition-all"
              >
                <option value="Gender-Neutral">Gender-Neutral Seat</option>
                <option value="Female-Only">Female-Only Pool</option>
              </select>
            </div>

            {/* Quota Select (Optional) */}
            <div className="space-y-1.5">
              <label htmlFor="student-quota" className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                Seat Quota Selection (Optional)
              </label>
              <select
                id="student-quota"
                value={quota}
                onChange={(e) => setQuota(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold focus:bg-white focus:ring-2 focus:ring-[#4F46E5] focus:border-indigo-500 outline-none text-sm transition-all"
              >
                <option value="All India">All India (OS / Non-Local)</option>
                <option value="Home State">Home State (HS Reserve)</option>
              </select>
            </div>

          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-400 font-medium">
              * Required inputs are marked. Double check your CRL rank card for extreme precision.
            </p>
            
            <button
              id="predictor-submit-button"
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 cursor-pointer scale-100 hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4 text-indigo-200 animate-pulse" />
              <span>Enter</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
