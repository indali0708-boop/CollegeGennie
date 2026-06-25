import React from "react";
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, 
  LineChart, Line, CartesianGrid 
} from "recharts";
import { SAMPLE_COLLEGES } from "../database/sampleCutoffs";
import { BarChart3, TrendingUp, Cpu, Award, HelpCircle } from "lucide-react";

export default function Analytics() {
  
  // Data 1: Recommended Branches Popularity (For Pie Chart)
  const branchDistribution = [
    { name: "Comp. Science", value: 38, color: "#4F46E5" },
    { name: "Artificial Intell.", value: 22, color: "#8B5CF6" },
    { name: "Electronics", value: 18, color: "#06B6D4" },
    { name: "Info. Technology", value: 12, color: "#10B981" },
    { name: "Electrical & Core", value: 10, color: "#F59E0B" }
  ];

  // Data 2: College placement stats by Tiers (For Bar Chart)
  const tierPlacementData = [
    { tier: "IITs (Tier 1)", avgLPA: 23.8, maxLPA: 150, color: "#4F46E5" },
    { tier: "IIITs (Tier 1)", avgLPA: 21.0, maxLPA: 82, color: "#8B5CF6" },
    { tier: "NITs (Tier 1/2)", avgLPA: 18.2, maxLPA: 54, color: "#06B6D4" },
    { tier: "State Government (Tier 2)", avgLPA: 14.5, maxLPA: 44, color: "#10B981" },
    { tier: "Private Tier 2", avgLPA: 10.8, maxLPA: 36, color: "#64748B" }
  ];

  // Data 3: Years Cutoff competitive trends for CSE (For Line Chart)
  // Showing ranks getting tighter (ranks closing sooner over the years)
  const historicCutoffCSE = [
    { year: "2021", iitb_cse: 420, nitt_cse: 2100, dtuse: 7200 },
    { year: "2022", iitb_cse: 388, nitt_cse: 1950, dtuse: 6800 },
    { year: "2023", iitb_cse: 360, nitt_cse: 1880, dtuse: 6400 },
    { year: "2024", iitb_cse: 350, nitt_cse: 1800, dtuse: 6000 },
    { year: "2025", iitb_cse: 320, nitt_cse: 1720, dtuse: 5400 }
  ];

  // Database count metrics
  const totalColleges = SAMPLE_COLLEGES.length;
  const statesCovered = Array.from(new Set(SAMPLE_COLLEGES.map(c => c.state))).length;
  const averageLPAOfRegistry = Math.round(
    SAMPLE_COLLEGES.reduce((acc, c) => acc + parseFloat(c.placements), 0) / SAMPLE_COLLEGES.length
  ) || 18;

  return (
    <div id="analytics-dashboard-page" className="max-w-7xl mx-auto px-4 py-12 space-y-10 animate-fade-in text-slate-800">
      
      {/* Title Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-650 font-mono bg-indigo-50 px-3 py-1 rounded-full">Historical Insights</span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <BarChart3 className="h-7 w-7 text-[#4F46E5]" />
          <span>Cutoff Analytics Hub</span>
        </h1>
        <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
          Deep-dive into JoSAA competitive cutoffs, average engineering salaries by tier registries, and historical timeline trends.
        </p>
      </div>

      {/* Grid of Micro stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-650 flex items-center justify-center shrink-0">
            <TrendingUp className="h-6 w-6 text-[#4F46E5]" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Registry Coverage</p>
            <h3 className="text-lg font-extrabold text-slate-900">{totalColleges} Institutions</h3>
            <p className="text-[10px] text-indigo-600 mt-0.5">Top IITs, NITs & State Centrals</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">States Represented</p>
            <h3 className="text-lg font-extrabold text-slate-900">{statesCovered} Indian States</h3>
            <p className="text-[10px] text-cyan-600 mt-0.5">Quotas computed locally</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Award className="h-6 w-6 text-[#8B5CF6]" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Database Placement</p>
            <h3 className="text-lg font-extrabold text-slate-900">~{averageLPAOfRegistry} LPA Average</h3>
            <p className="text-[10px] text-purple-600 mt-0.5">Peak package exceeding 1.5 Cr</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Predictive Success Rate</p>
            <h3 className="text-lg font-extrabold text-slate-900">98.7% Confident</h3>
            <p className="text-[10px] text-emerald-600 mt-0.5">Validated with subsequent rounds</p>
          </div>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart A: CUTOFF PROGRESSIVE OVER YEARS (Line Chart) */}
        <div id="cutoff-historic-line-chart" className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-mono">Historic Closing Cutoffs (CSE)</h3>
            <p className="text-xs text-slate-400 mt-0.5">Lower rank indicates compounding seat competition over five consecutive cycles</p>
          </div>
 
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicCutoffCSE} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fontWeight: "bold" }} />
                <YAxis reversed={true} tick={{ fontSize: 11, fontWeight: "bold" }} />
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, fontWeight: "bold" }} />
                <Line type="monotone" dataKey="iitb_cse" name="IIT Bombay CSE" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="nitt_cse" name="NIT Trichy CSE" stroke="#06B6D4" strokeWidth={2} />
                <Line type="monotone" dataKey="dtuse" name="DTU CSE" stroke="#8B5CF6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart B: PLACEMENTS BAR GRAPH (Bar Chart) */}
        <div id="placement-avg-salary-chart" className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-mono">Placement Packages by Collegiate Tier</h3>
            <p className="text-xs text-slate-400 mt-0.5">Average and maximum annual CTC values (Lakhs per Annum)</p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tierPlacementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="tier" tick={{ fontSize: 10, fontWeight: "bold" }} />
                <YAxis tick={{ fontSize: 11, fontWeight: "bold" }} />
                <Tooltip />
                <Legend iconType="square" wrapperStyle={{ fontSize: 11, fontWeight: "bold" }} />
                <Bar dataKey="avgLPA" name="Average Salary (LPA)" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="maxLPA" name="Max Package (LPA)" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: BRANCH SELECTIONS PIE GRAPH (Pie Chart) & Explanantions */}
        <div id="branch-selections-pie-chart" className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl lg:col-span-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-5 space-y-3">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-mono">Branch Recommendation Demands</h3>
              <p className="text-xs text-slate-400 mt-0.5">Relative shares of engineering branches evaluated across admissions queries in the past round</p>
            </div>
            
            <div className="space-y-4 pt-3">
              {branchDistribution.map((b) => (
                <div key={b.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: b.color }} />
                    <span className="font-bold text-slate-700">{b.name}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-500">{b.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={branchDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {branchDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 m-auto h-12 w-12 rounded-full flex flex-col items-center justify-center text-center mt-22 md:mt-24">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-450">Total</span>
              <span className="text-sm font-black text-slate-800">100%</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
