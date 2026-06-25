import React, { useState } from "react";
import { 
  Sparkles, Download, Bookmark, BookOpen, AlertCircle, RefreshCw, 
  CheckCircle, ArrowLeft, Lightbulb, MapPin, DollarSign, Award, ArrowUpRight 
} from "lucide-react";
import { StudentProfile, RecommendationResponse, SavedPrediction } from "../types";
import { safeAlert, safePrint } from "../utils/safeWindow";

interface ResultsProps {
  profile: StudentProfile | null;
  recommendations: RecommendationResponse | null;
  onBack: () => void;
  setActiveTab: (tab: string) => void;
}

export default function Results({ profile, recommendations, onBack, setActiveTab }: ResultsProps) {
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");

  if (!profile || !recommendations) {
    return (
      <div id="results-empty-state" className="text-center py-20 bg-slate-50 min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <AlertCircle className="h-12 w-12 text-slate-400" />
        <h3 className="text-lg font-bold text-slate-700">No Prediction Loaded</h3>
        <p className="text-sm text-slate-450 max-w-sm">Please launch the predictor form and submit details to generate analytical charts.</p>
        <button onClick={onBack} className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">
          Go To Predictor
        </button>
      </div>
    );
  }

  // Determine Overall Admission Probability Level based onสูงสุด
  const maxProb = recommendations.topRecommendations.length > 0 
    ? Math.max(...recommendations.topRecommendations.map((r) => r.probability))
    : 50;

  let overallLevel: { text: "Very High" | "High" | "Medium" | "Low" | "Very Low"; color: string; bg: string; textClass: string; desc: string } = {
    text: "Medium",
    color: "bg-amber-500",
    bg: "bg-amber-50",
    textClass: "text-amber-750",
    desc: "Strategic counselling applications advised."
  };

  if (maxProb >= 85) {
    overallLevel = { text: "Very High", color: "bg-emerald-600", bg: "bg-emerald-50", textClass: "text-emerald-800", desc: "Highly secure chances. Multiple premium core and branch alignments are safe." };
  } else if (maxProb >= 70) {
    overallLevel = { text: "High", color: "bg-emerald-500", bg: "bg-emerald-50/50", textClass: "text-emerald-700", desc: "Very secure chances. Primary target choices remain highly accessible." };
  } else if (maxProb >= 45) {
    overallLevel = { text: "Medium", color: "bg-amber-500", bg: "bg-amber-50", textClass: "text-amber-700", desc: "Moderate competitive odds. Balance list with secondary choices under state quotas." };
  } else if (maxProb >= 20) {
    overallLevel = { text: "Low", color: "bg-rose-500", bg: "bg-rose-50", textClass: "text-rose-700", desc: "Difficult target branches. Focus operations on safety backup catalogs." };
  } else {
    overallLevel = { text: "Very Low", color: "bg-rose-600", bg: "bg-rose-50/80", textClass: "text-rose-800", desc: "Prestige schools highly constrained. Seek secondary branches or state institutions." };
  }

  // Action: Save to backend database
  async function handleSavePrediction() {
    setSaving(true);
    setSaveSuccess(false);

    try {
      const savedObj: SavedPrediction = {
        id: `pred_${Date.now()}`,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        profile,
        recommendations,
      };

      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(savedObj),
      });

      if (!res.ok) throw new Error("Could not save prediction.");
      
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      safeAlert("Uh oh! Failed to save the prediction. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // Export: TXT ASCII Report
  function handleExportTXT() {
    let output = `====================================================\n`;
    output += `       COLLEGE COMPASS AI - PATHFINDER ADVICE\n`;
    output += `====================================================\n`;
    output += `DATE GENERATED: ${new Date().toLocaleDateString()}\n`;
    output += `STUDENT PROFILE PARTICULARS:\n`;
    output += ` - JEE / Entrance Rank: ${profile?.rank}\n`;
    output += ` - Seat Category: ${profile?.category}\n`;
    output += ` - Target Branch: ${profile?.branch}\n`;
    output += ` - Home Dominic State: ${profile?.state}\n`;
    output += ` - Gender Supernumerary: ${profile?.gender || "Gender-Neutral"}\n`;
    output += ` - Reserved Quota: ${profile?.quota || "Default"}\n\n`;

    output += `SUMMARY ADMISSION ODDS: ${overallLevel.text} (Peak probability: ${maxProb}%)\n\n`;

    output += `TOP PREDICTED MATCHES:\n`;
    recommendations?.topRecommendations.forEach((r, idx) => {
      output += `${idx + 1}. [${r.chance}] ${r.collegeName}\n`;
      output += `   Branch: ${r.branch} | Probability: ${r.probability}%\n`;
      output += `   Cutoff Reference: ${r.expectedCutoffRange}\n`;
      output += `   Advise: ${r.reason}\n\n`;
    });

    output += `PERSONALIZED AI COUNSELOR GUIDANCE:\n`;
    output += `${recommendations?.personalizedAdvice}\n\n`;

    output += `====================================================\n`;
    output += `Thank you for utilizing ColleGenie.\n`;

    // Download trig
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `collegenie_report_${profile?.rank}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Export: CSV Spreadsheet
  function handleExportCSV() {
    let headers = "College Name,Engineering Branch,Admission Probability %,Cutoff Range Reference,Safety Tier\n";
    let rows = recommendations?.topRecommendations.map(r => 
      `"${r.collegeName}","${r.branch}",${r.probability},"${r.expectedCutoffRange}","${r.chance}"`
    ).join("\n") || "";

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `collegenie_matches_${profile?.rank}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Trigger Print to save as PDF
  function handlePrintPDF() {
    safePrint();
  }

  const INSTITUTION_TYPES = [
    { value: "All", label: "All Institutions" },
    { value: "IIT", label: "IITs" },
    { value: "NIT", label: "NITs" },
    { value: "IIIT", label: "IIITs" },
    { value: "GFTI", label: "GFTIs" },
    { value: "Central University", label: "Central Universities" },
    { value: "State Government College", label: "State Govt. Colleges" },
    { value: "Private Institution", label: "Private Institutions" }
  ];

  const filteredRecs = recommendations.topRecommendations.filter((rec) => {
    const matchesType = selectedType === "All" || rec.institutionType === selectedType;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      rec.collegeName.toLowerCase().includes(searchLower) ||
      rec.branch.toLowerCase().includes(searchLower) ||
      (rec.state || "").toLowerCase().includes(searchLower);
    return matchesType && matchesSearch;
  });

  return (
    <div id="results-page-wrapper" className="max-w-7xl mx-auto px-4 py-8 animate-fade-in spacing-y-8 text-slate-800">
      
      {/* 1. Header Toolbar with Dynamic Actions */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
        
        {/* Back and Brand summary */}
        <div>
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] transition-colors uppercase tracking-wider mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Refine Metrics</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Admissions Report for Rank: <span className="font-mono text-[#4F46E5]">#{profile.rank}</span>
          </h1>
          <p className="text-slate-500 text-xs font-medium">
            Evaluated for <span className="font-bold text-slate-750">{profile.category}</span> seat reserves, targeting <span className="font-bold text-slate-750">{profile.branch}</span>
          </p>
        </div>

        {/* Action Widgets */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Bookmark Save */}
          <button
            onClick={handleSavePrediction}
            disabled={saving}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 transition-all cursor-pointer ${
              saveSuccess 
                ? "bg-emerald-50 border-emerald-300 text-emerald-700" 
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {saveSuccess ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-600 animate-bounce" />
                <span>Saved Report!</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 text-slate-400" />
                <span>{saving ? "Saving..." : "Save Report"}</span>
              </>
            )}
          </button>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
          >
            <Download className="h-4 w-4 text-slate-450" />
            <span>Export CSV</span>
          </button>

          {/* Export TXT */}
          <button
            onClick={handleExportTXT}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
          >
            <Download className="h-4 w-4 text-slate-450" />
            <span>Export TXT</span>
          </button>

          {/* Output dynamic browser Print (PDF) */}
          <button
            onClick={handlePrintPDF}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-[#4F46E5] text-white hover:bg-[#4338CA] transition-all cursor-pointer shadow-md shadow-indigo-100"
          >
            <Sparkles className="h-4 w-4 text-indigo-205" />
            <span>Print Report (PDF)</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Analytical layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:block">
        
        {/* LEFT COLUMN: Prime summary and specific lists */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* A. Overall Probability Card */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className={`h-24 w-24 rounded-full ${overallLevel.bg} flex flex-col items-center justify-center border border-slate-200 shrink-0 text-center shadow-inner`}>
              <span className={`text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400`}>Score</span>
              <span className={`text-2xl font-black text-slate-900`}>{maxProb}%</span>
              <span className={`text-[9px] font-bold ${overallLevel.textClass} uppercase tracking-wide`}>{overallLevel.text}</span>
            </div>

            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] font-mono">Admission Analysis</span>
              <h3 className="font-extrabold text-lg text-slate-900">Your Competitive Admissions Profile: <span className="text-[#4F46E5]">{overallLevel.text} Probability</span></h3>
              <p className="text-slate-600 text-xs leading-relaxed max-w-xl">
                {overallLevel.desc} Ranks around <span className="font-bold text-slate-800">#{profile.rank}</span> are evaluated dynamically against regional state reserve seats. Utilize backup programs below to assure placement security.
              </p>
            </div>
          </div>

          {/* B. Top Matches List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <Award className="h-5 w-5 text-indigo-600" />
                  <span>Eligible Admissions & Placements ({filteredRecs.length})</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Institutions where your rank falls within historical cutoff ranges</p>
              </div>
              <span className="text-xs font-mono font-bold text-[#4F46E5] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full self-start sm:self-center">
                {filteredRecs.length} options matching
              </span>
            </div>

            {/* Filters and Search toolbar */}
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search college name, course, branch, or state (e.g. Delhi, Computer Science)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4F46E5] transition-all font-medium text-slate-800 placeholder-slate-400 bg-white"
                />
                <span className="absolute left-3 top-3.5 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </span>
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Institution Type Tabs */}
              <div className="flex flex-wrap gap-1 overflow-x-auto pb-1 scrollbar-none">
                {INSTITUTION_TYPES.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer border ${
                      selectedType === type.value
                        ? "bg-[#4F46E5] text-white border-[#4F46E5] shadow-xs"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredRecs.length > 0 ? (
                filteredRecs.map((rec, i) => {
                  const isHomeState = (rec.state || "").toLowerCase().trim() === (profile.state || "").toLowerCase().trim();
                  
                  return (
                    <div 
                      key={i} 
                      className="group border border-slate-205 bg-white hover:border-indigo-200 hover:shadow-xs p-5 rounded-xl transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        
                        <div className="space-y-3.5 w-full">
                          {/* Top row with badges and state info */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-150">
                              {rec.institutionType || "State Government College"}
                            </span>
                            <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-150 flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              <span>Eligible Cutoff Match</span>
                            </span>
                            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-slate-400" />
                              <span>{rec.state || "India"}</span>
                            </span>
                            {isHomeState && (
                              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-150">
                                Home State Quota
                              </span>
                            )}
                          </div>

                          <div>
                            <h4 className="font-extrabold text-slate-905 text-sm tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                              {rec.collegeName}
                            </h4>
                            <p className="text-xs font-bold text-slate-700 mt-1">
                              {rec.branch}
                            </p>
                          </div>

                          {/* Data Columns requested by the user */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Seat Category</p>
                              <p className="font-bold text-slate-750 mt-0.5">{rec.category || profile.category}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-sans">State</p>
                              <p className="font-bold text-slate-755 mt-0.5">{rec.state || "N/A"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Rank</p>
                              <p className="font-bold text-indigo-600 mt-0.5">#{profile.rank}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Last Yr Closing Rank</p>
                              <p className="font-bold text-emerald-700 mt-0.5">
                                #{rec.closingRank || rec.expectedCutoffRange.split(" - ")[1] || "N/A"}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs text-slate-500 leading-relaxed font-sans font-medium">
                            {rec.reason}
                          </p>

                        </div>

                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl bg-slate-50 space-y-2">
                  <AlertCircle className="h-8 w-8 text-slate-400 mx-auto" />
                  <p className="text-xs font-semibold text-slate-700">No matching institutions found</p>
                  <p className="text-[11px] text-slate-400">Try broadening your search term or selecting another institution tier.</p>
                </div>
              )}
            </div>
          </div>

          {/* C. Personalized AI Advice */}
          <div className="bg-slate-50 rounded-2xl border-l-[6px] border-[#4F46E5] border-y border-r border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-[#8B5CF6] animate-pulse" />
              <h3 className="text-base font-bold text-slate-900 tracking-tight">Personalized Counselor Assessment</h3>
            </div>
            
            <p className="text-slate-700 text-xs leading-relaxed font-sans font-medium whitespace-pre-wrap">
              {recommendations.personalizedAdvice}
            </p>

            <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5 pt-3 border-t border-slate-200">
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
              <span>Synthesised dynamically via server-side Gemini AI counselor intelligence.</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Bucket categories, alternative branches, and backup lists */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* 1. Categorization buckets */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-200 pb-3">Admission Buckets</h3>
            
            <div className="space-y-5">
              
              {/* Safe */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Safe Targets (≥70%)</span>
                {recommendations.categories.safeColleges.length > 0 ? (
                  <div className="space-y-2 pl-2.5 border-l border-emerald-300">
                    {recommendations.categories.safeColleges.map((c, i) => (
                      <div key={i} className="text-xs">
                        <p className="font-bold text-slate-800 truncate">{c.collegeName}</p>
                        <p className="text-[10px] text-slate-500 truncate">{c.branch} ({c.probability}%)</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 pl-2">No colleges fall into this category for this rank.</p>
                )}
              </div>

              {/* Moderate */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded">Moderate Targets (40%-69%)</span>
                {recommendations.categories.moderateColleges.length > 0 ? (
                  <div className="space-y-2 pl-2.5 border-l border-indigo-300">
                    {recommendations.categories.moderateColleges.map((c, i) => (
                      <div key={i} className="text-xs">
                        <p className="font-bold text-slate-800 truncate">{c.collegeName}</p>
                        <p className="text-[10px] text-slate-500 truncate">{c.branch} ({c.probability}%)</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 pl-2">No moderate matches computed.</p>
                )}
              </div>

              {/* Dream */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet-600 font-bold bg-violet-50 px-2 py-0.5 rounded">Dream / Reach Targets (&lt;40%)</span>
                {recommendations.categories.dreamColleges.length > 0 ? (
                  <div className="space-y-2 pl-2.5 border-l border-violet-300">
                    {recommendations.categories.dreamColleges.map((c, i) => (
                      <div key={i} className="text-xs">
                        <p className="font-bold text-slate-800 truncate">{c.collegeName}</p>
                        <p className="text-[10px] text-slate-500 truncate">{c.branch} ({c.probability}%)</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 pl-2">No reach colleges matches found.</p>
                )}
              </div>

            </div>
          </div>

          {/* 2. Alternative branches */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-200 pb-3">Alternative Streams</h3>
            
            <div className="space-y-4 shadow-none">
              {recommendations.alternativeBranches.map((alt, i) => (
                <div key={i} className="space-y-1 p-3 bg-slate-50 rounded-lg border border-slate-150">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="truncate">{alt.branch}</span>
                    <span className="text-[#4F46E5] shrink-0 font-mono font-bold">{alt.averageProbability}% odds</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal mt-0.5">{alt.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Backup options and fees */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-200 pb-3">Backup Safety Lists</h3>
            
            <div className="space-y-3.5">
              {recommendations.backupOptions.map((b, i) => (
                <div key={i} className="flex justify-between items-start gap-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">{b.collegeName}</p>
                    <p className="text-[10px] text-slate-500 truncate">{b.branch}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.2 rounded font-sans">
                      {b.fees}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
