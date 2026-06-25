import React, { useState } from "react";
import { SAMPLE_COLLEGES } from "../database/sampleCutoffs";
import { Settings, ShieldCheck, Database, RefreshCw, Trash2, CheckCircle, Info, ExternalLink } from "lucide-react";
import { safeConfirm, safeAlert } from "../utils/safeWindow";

export default function SettingsPage() {
  const [resetting, setResetting] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  // Reset/Clear bookmarks list
  async function handleResetHistory() {
    if (!safeConfirm("Are you sure you want to delete ALL saved prediction histories on the database? This is irreversible.")) {
      return;
    }

    setResetting(true);
    setResetSuccess(false);

    try {
      // Fetch list and delete sequentially or clear in bulk
      const listRes = await fetch("/api/saved");
      if (listRes.ok) {
        const data = await listRes.json();
        const predictions = data.predictions || [];
        
        // Loop and delete
        for (const p of predictions) {
          await fetch(`/api/saved/${p.id}`, { method: "DELETE" });
        }
      }

      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      safeAlert("Failed to reset history database.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div id="settings-page" className="max-w-7xl mx-auto px-4 py-12 space-y-10 animate-fade-in">
      
      {/* Title Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono bg-indigo-50 px-3 py-1 rounded-full">System & Metadata</span>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
          <Settings className="h-7 w-7 text-indigo-600" />
          <span>Registry & Configuration</span>
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          View information regarding our baseline cutoff databases, JoSAA metrics, or manage saved platform files.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Database Registry Stats (Scrollable) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-50">
            <Database className="h-5.5 w-5.5 text-indigo-600" />
            <div>
              <h3 className="font-bold text-slate-800 text-base">Historical JoSAA Cutoffs Registry</h3>
              <p className="text-xs text-slate-400 mt-0.5">Pre-populated base cutoffs derived across IIT, NIT, and IIIT round closing cutoffs</p>
            </div>
          </div>

          <div className="max-h-[460px] overflow-y-auto space-y-3 pr-2 scrollbar-thin">
            {SAMPLE_COLLEGES.map((college) => (
              <div 
                key={college.id} 
                className="border border-slate-100 p-4 rounded-xl space-y-2.5 bg-slate-50/50 hover:bg-slate-50 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <h4 className="font-bold text-slate-800 text-xs">{college.collegeName}</h4>
                  <span className="text-[9px] font-mono font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full uppercase">
                    Tier {college.tier}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium text-slate-600">
                  <div>
                    <p className="text-[10px] text-slate-400">Stream branch</p>
                    <p className="text-slate-700 font-semibold truncate leading-tight mt-0.5">{college.branch}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Location</p>
                    <p className="text-slate-700 font-semibold truncate leading-tight mt-0.5">{college.location}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Average Salary</p>
                    <p className="text-emerald-600 font-bold leading-tight mt-0.5">{college.placements}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Annual fees</p>
                    <p className="text-slate-700 font-semibold leading-tight mt-0.5">{college.fees}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Key Configurations & Resets */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* A. System configuration API */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Platform Credentials</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 text-indigo-650 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-700">Gemini AI Safe proxy</h4>
                  <p className="text-slate-500 leading-normal">
                    Admissions advice is routed server-side. No API keys are visible to the browser or developer debugger.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-700">JoSAA / CSAB Rules</h4>
                  <p className="text-slate-400 leading-normal">
                    This directory dynamically implements category multiplier tables (General, OBC, SC, ST, EWS) based on central seat allocation quotas of previous rounds.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* B. Reset Platform History */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-rose-800 text-sm border-b border-rose-50 pb-2 flex items-center gap-1.5">
              <Trash2 className="h-4.5 w-4.5 text-rose-500" />
              <span>Danger Zone</span>
            </h3>

            <p className="text-slate-500 text-xs leading-relaxed">
              If you wish to empty all prediction reports saved in the bookmark section, invoke the system reset button below.
            </p>

            <button
              id="reset-platform-button"
              onClick={handleResetHistory}
              disabled={resetting}
              className={`w-full py-2.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                resetSuccess 
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-rose-50 hover:bg-rose-100 border-rose-100 text-rose-700"
              }`}
            >
              {resetSuccess ? (
                <>
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Registry Cleared!</span>
                </>
              ) : (
                <>
                  <RefreshCw className={`h-4 w-4 ${resetting ? "animate-spin" : ""}`} />
                  <span>{resetting ? "Resetting..." : "Reset Platform Memory"}</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
