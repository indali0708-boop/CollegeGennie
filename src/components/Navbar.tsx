import React from "react";
import { Compass, BarChart3, Bookmark, MessageSquare, Settings, Home, Sparkles } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "predictor", label: "College Predictor", icon: Compass, highlight: true },
    { id: "analytics", label: "Analytics Hub", icon: BarChart3 },
    { id: "saved", label: "Saved Predicts", icon: Bookmark },
    { id: "advisor", label: "Career Chat", icon: MessageSquare },
    { id: "settings", label: "Registry & Info", icon: Settings },
  ];

  return (
    <header id="main-navbar" className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          className="flex cursor-pointer items-center gap-2.5" 
          onClick={() => setActiveTab("home")}
          id="nav-brand-container"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
            <Compass className="h-5.5 w-5.5 animate-spin-slow" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
              ColleGenie
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links (Aligned to Right) */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? "text-indigo-600 animate-pulse" : "text-slate-400 group-hover:text-slate-600"}`} />
                <span>{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Bar Tab Indicator Layout */}
      <div className="md:hidden flex justify-around border-t border-slate-100 bg-white py-2 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-mobile-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                isActive ? "text-indigo-600 font-medium" : "text-slate-400"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px]">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
