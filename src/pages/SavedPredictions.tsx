import React, { useState, useEffect } from "react";
import { Bookmark, Search, Trash2, ArrowUpRight, AlertCircle, Loader2, Sparkles, SlidersHorizontal } from "lucide-react";
import { SavedPrediction } from "../types";
import { safeConfirm, safeAlert } from "../utils/safeWindow";

interface SavedPredictionsProps {
  onSelectSaved: (item: SavedPrediction) => void;
  setActiveTab: (tab: string) => void;
}

export default function SavedPredictions({ onSelectSaved, setActiveTab }: SavedPredictionsProps) {
  const [items, setItems] = useState<SavedPrediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Fetch from Express API on mount
  async function fetchSaved() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/saved");
      if (!res.ok) throw new Error("Could not load predictions list.");
      const data = await res.json();
      setItems(data.predictions || []);
    } catch (err: any) {
      console.error(err);
      setError("Failed to coordinate with saving registry on backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSaved();
  }, []);

  // Filter based on search query
  const filteredItems = items.filter((item) => {
    const query = searchQuery.toLowerCase();
    const matchProfile = 
      item.profile.branch.toLowerCase().includes(query) ||
      item.profile.category.toLowerCase().includes(query) ||
      item.profile.rank.toString().includes(query) ||
      item.profile.state.toLowerCase().includes(query);

    const matchColleges = item.recommendations.topRecommendations.some((r) =>
      r.collegeName.toLowerCase().includes(query)
    );

    return matchProfile || matchColleges;
  });

  // Action: Delete prediction
  async function handleDelete(id: string, e: React.MouseEvent) {
    e.stopPropagation(); // Prevent opening/selecting when trash clicked
    
    if (!safeConfirm("Are you sure you want to permanently delete this saved prediction report?")) {
      return;
    }

    try {
      const res = await fetch(`/api/saved/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete record.");
      
      // Update local state immediately
      setItems((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      console.error(err);
      safeAlert("Uh oh! Failed to delete. Please reload and try again.");
    }
  }

  if (loading) {
    return (
      <div id="saved-loading-state" className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center space-y-2">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto" />
          <p className="text-sm font-semibold text-slate-500">Retrieving saved reports list...</p>
        </div>
      </div>
    );
  }

  return (
    <div id="saved-predictions-page" className="max-w-7xl mx-auto px-4 py-12 space-y-8 animate-fade-in text-slate-800 font-sans">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-650 font-mono bg-indigo-50 px-3 py-1 rounded-full">Archive & Bookmarks</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Bookmark className="h-7 w-7 text-[#4F46E5] fill-[#4F46E5]" />
            <span>Saved Admission Predictions</span>
          </h1>
          <p className="text-slate-500 text-sm max-w-xl">
            Access and re-evaluate historically bookmarked reports below. Click any card to re-open charts.
          </p>
        </div>
      </div>

      {error ? (
        <div className="p-4 bg-rose-50 border border-rose-150 text-rose-700 text-xs rounded-xl flex items-center gap-2 max-w-lg animate-shake">
          <AlertCircle className="h-5 w-5 text-rose-500" />
          <span>{error}</span>
          <button onClick={fetchSaved} className="underline font-bold ml-2">Retry</button>
        </div>
      ) : items.length === 0 ? (
        
        // Blank state
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-2xl mx-auto space-y-5 flex flex-col items-center">
          <div className="h-14 w-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-450 border border-slate-250">
            <Bookmark className="h-6 w-6 text-slate-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">No Saved Predictions Found</h3>
            <p className="text-slate-500 text-xs max-w-sm">
              Predictions you select "Save Report" on are bookmarked here for rapid reference. Let's make one!
            </p>
          </div>
          <button 
            onClick={() => setActiveTab("predictor")}
            className="px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs shadow-lg shadow-indigo-100 transition-all cursor-pointer"
          >
            Go To Predictor
          </button>
        </div>

      ) : (

        // Populated state with Search and Cards
        <div className="space-y-6">
          
          {/* Search bar */}
          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm max-w-lg">
            <Search className="h-4.5 w-4.5 text-slate-400 ml-1.5" />
            <input 
              type="text"
              placeholder="Search by branch, category, college name, or rank..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent focus:outline-none text-xs text-slate-700 font-bold"
            />
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => onSelectSaved(item)}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-300 hover:shadow-md shadow-sm transition-all cursor-pointer flex flex-col justify-between group scale-100 hover:scale-[1.01]"
              >
                <div className="space-y-4">
                  {/* Date, Delete */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{item.date}</span>
                    <button 
                      onClick={(e) => handleDelete(item.id, e)}
                      id={`delete-saved-${item.id}`}
                      className="p-1.5 rounded-lg text-slate-450 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Summary Profile */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                        Rank #{item.profile.rank}
                      </span>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">{item.profile.category}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug">{item.profile.branch}</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Home Dominic State: {item.profile.state}</p>
                  </div>

                  {/* Top Match recommendation teaser */}
                  {item.recommendations.topRecommendations.length > 0 && (
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                      <p className="text-[9px] text-slate-400 uppercase font-mono tracking-wider font-bold">Top Match predicted</p>
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {item.recommendations.topRecommendations[0].collegeName}
                      </p>
                      <p className="text-[10.5px] text-[#4F46E5] font-bold">
                        {item.recommendations.topRecommendations[0].chance} Odds ({item.recommendations.topRecommendations[0].probability}% chance)
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#4F46E5] group-hover:text-[#4338CA] transition-colors">
                  <span>Re-examine Full Report</span>
                  <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-xs text-slate-450 italic p-4 font-semibold">No results matched your search query. Try another keyword!</p>
          )}

        </div>

      )}

    </div>
  );
}
