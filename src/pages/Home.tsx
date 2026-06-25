import React from "react";
import { Compass, Shield, Cpu, GraduationCap, ArrowRight } from "lucide-react";

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export default function Home({ setActiveTab }: HomeProps) {
  const datasetInfo = [
    { title: "IIT/NIT Cutoff Databases", desc: "Aggregated historical closing ranks across JoSAA admission rounds for consistent assessment." },
    { title: "Seat Reservation Matrices", desc: "Handles Open, OBC-NCL, SC, ST, and EWS seat availability multipliers dynamically." },
    { title: "Interactive Advisory System", desc: "Powered by Gemini to provide insights regarding branch options, stream trends, and placement metrics." }
  ];

  return (
    <div id="home-page-container" className="animate-fade-in bg-slate-50 min-h-screen">
      
      {/* Hero / Abstract Section */}
      <section id="hero-banner" className="relative overflow-hidden pt-12 pb-14">
        <div className="absolute inset-x-0 top-0 -z-10 h-[360px] bg-gradient-to-b from-indigo-50/40 via-white to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Engineering Admission Predictor</span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl leading-tight">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Best College</span>
            </h1>
            
            {/* Abstract */}
            <p className="text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
              An interactive predictive platform designed to help admission candidates analyze previous engineering cutoffs. Explore category-specific seat matrices, examine regional metrics, and find eligible college courses seamlessly.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                id="hero-primary-cta"
                onClick={() => setActiveTab("predictor")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer scale-100 hover:scale-[1.01]"
              >
                <span>Predict College</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
              
              <button
                id="hero-secondary-cta"
                onClick={() => setActiveTab("advisor")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 border border-slate-200 transition-all cursor-pointer"
              >
                <span>AI Assistant</span>
              </button>
            </div>
          </div>

          {/* Interactive UI Showcase Mockup */}
          <div className="mt-12 relative rounded-2xl border border-slate-150 bg-white p-4 shadow-sm max-w-3xl mx-auto">
            <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="text-xs text-slate-400 font-mono ml-2">Admissions Decision Modeling Engine</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="bg-white p-4 rounded-lg border border-slate-105 text-center">
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Eligible safe Option</span>
                <h4 className="font-bold text-slate-800 text-sm mt-2">NIT Trichy - ECE</h4>
                <p className="text-xs text-slate-400 mt-1">Typical Cutoff: 1801 - 4200</p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[90%]" />
                </div>
                <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">High Probability</span>
              </div>

              <div className="bg-white p-4 rounded-lg border border-slate-105 text-center">
                <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Moderate Option</span>
                <h4 className="font-bold text-slate-800 text-sm mt-2">IIT Bombay - EE</h4>
                <p className="text-xs text-slate-400 mt-1">Typical Cutoff: 351 - 1500</p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[60%]" />
                </div>
                <span className="text-[10px] text-indigo-600 font-bold mt-1 inline-block">Moderate Probability</span>
              </div>

              <div className="bg-white p-4 rounded-lg border border-slate-105 text-center">
                <span className="text-[10px] text-violet-600 font-bold bg-violet-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Dream Option</span>
                <h4 className="font-bold text-slate-800 text-sm mt-2">IIT Bombay - CSE</h4>
                <p className="text-xs text-slate-400 mt-1">Typical Cutoff: 1 - 350</p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-violet-500 h-full w-[20%]" />
                </div>
                <span className="text-[10px] text-violet-600 font-bold mt-1 inline-block">Low Probability</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology-overview" className="bg-white py-14 border-t border-slate-150">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-left space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Platform Features & Methodology
            </h2>
            <p id="methodology-subheading" className="text-slate-500 text-sm mt-1">
              Engineered with modern high-performance tools to deliver state-level admissions prediction capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {datasetInfo.map((info, i) => (
              <div key={i} className="space-y-2 border-l-2 border-indigo-500 pl-4 py-1">
                <h3 className="font-bold text-slate-800 text-sm">{info.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{info.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50/50 rounded-xl p-5 border border-indigo-100 text-xs text-slate-600 space-y-2">
            <h4 id="academic-notes-title" className="font-bold text-indigo-900 flex items-center gap-1.5">
              <Shield className="h-4 w-4" />
              <span>Notice & Disclaimer</span>
            </h4>
            <p className="leading-relaxed">
              Although cutoff data points are mapped against public JoSAA opening and closing trends, they do not guarantee official placement allotments. Users are strongly advised to review official seat matrices from central regulatory committees before completing final counselling submissions.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
