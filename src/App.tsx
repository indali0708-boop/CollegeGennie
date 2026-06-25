import React, { useState } from "react";
import Navbar from "./components/Navbar";

// Page imports
import Home from "./pages/Home";
import Predictor from "./pages/Predictor";
import Results from "./pages/Results";
import Analytics from "./pages/Analytics";
import SavedPredictions from "./pages/SavedPredictions";
import CareerAdvisor from "./pages/CareerAdvisor";
import SettingsPage from "./pages/Settings";

import { StudentProfile, RecommendationResponse, SavedPrediction } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  
  // App-wide admissions state
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);

  // When a saved prediction is loaded from Saved Tab
  function handleSelectSaved(item: SavedPrediction) {
    setProfile(item.profile);
    setRecommendations(item.recommendations);
    setActiveTab("results");
  }

  // When results are generated from Predictor Tab
  function handlePredictResults(res: RecommendationResponse, studentProfile: StudentProfile) {
    setProfile(studentProfile);
    setRecommendations(res);
  }

  // Page switcher
  function renderActiveView() {
    switch (activeTab) {
      case "home":
        return <Home setActiveTab={setActiveTab} />;
      case "predictor":
        return (
          <Predictor 
            onResults={handlePredictResults} 
            setActiveTab={setActiveTab} 
          />
        );
      case "results":
        return (
          <Results 
            profile={profile} 
            recommendations={recommendations} 
            onBack={() => setActiveTab("predictor")}
            setActiveTab={setActiveTab}
          />
        );
      case "analytics":
        return <Analytics />;
      case "saved":
        return (
          <SavedPredictions 
            onSelectSaved={handleSelectSaved} 
            setActiveTab={setActiveTab} 
          />
        );
      case "advisor":
        return <CareerAdvisor />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  }

  return (
    <div id="college-compass-app" className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      
      {/* Scrollable Upper Section */}
      <div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="pb-16">
          {renderActiveView()}
        </main>
      </div>

    </div>
  );
}
