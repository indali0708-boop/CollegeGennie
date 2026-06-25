import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, HelpCircle, Loader2, ArrowRight } from "lucide-react";
import { ChatMessage } from "../types";

export default function CareerAdvisor() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init_msg",
      role: "model",
      content: "Hello! I am your AI Career Advisor & Admissions Counselor. I specialize in engineering programs, collegiate placements, seat category reserving, and branch selections. Ask me anything to assist your career choice! \n\n**Common starting topics you can explore:**\n* CSE vs emerging specs like AI/Data Science\n* High prestige IIT lower branch vs NIT top branch\n* Core branches (Electrical/Mech) career routes",
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    }
  ]);

  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Suggested quick prompts/questions
  const STARTER_PROMPTS = [
    { title: "CSE vs AI Specialization", q: "Should I choose core Computer Science Engineering (CSE) or specialize in Artificial Intelligence (AI)?" },
    { title: "IIT Prestige vs NIT Branch", q: "Should I choose a higher prestige IIT with a lower branch (like Civil) or a Tier 1 NIT with Computer Science?" },
    { title: "Core Mechanical Outlook", q: "Is Mechanical Engineering a good career option now, and what are its tech placement pathways?" },
    { title: "Placements Comparison", q: "Which colleges generally have better placement statistics for Electronics (ECE) branches?" }
  ];

  // Auto-scroll inside chat stream to bottom cleanly without jumping the browser page/iframe viewport
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, loading]);

  // Handle message send
  async function handleSendMessage(textToSend: string) {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `m_${Date.now()}_u`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const chatHistory = [...messages, userMsg];
      
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!res.ok) throw new Error("Could not fetch advisor response.");
      const data = await res.json();

      const modelMsg: ChatMessage = {
        id: `m_${Date.now()}_m`,
        role: "model",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, modelMsg]);

    } catch (err) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `m_${Date.now()}_e`,
        role: "model",
        content: "I apologize, counseling servers are exceptionally busy. Ask me about average placement salaries, JoSAA rules, or general branch selections and I can guide you right away!",
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  // Pre-process raw markdown into simple visual formatting
  function formatReply(text: string) {
    return text.split("\n").map((line, idx) => {
      // Bold parts
      let formattedLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      
      // Match bold tags
      formattedLine = formattedLine.replace(boldRegex, "<strong>$1</strong>");

      if (line.startsWith("* ") || line.startsWith("- ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-xs leading-relaxed text-slate-700 py-0.5" dangerouslySetInnerHTML={{ __html: formattedLine.substring(2) }} />
        );
      }
      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-xs leading-relaxed text-slate-700" dangerouslySetInnerHTML={{ __html: formattedLine }} />
      );
    });
  }

  return (
    <div id="career-advisor-page" className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      
      {/* LEFT COLUMN: Overview and clickable starting queries */}
      <div className="lg:col-span-4 space-y-6">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono bg-indigo-50 px-3 py-1 rounded-full">Interactive AI Chat</span>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <MessageSquare className="h-7 w-7 text-indigo-600" />
            <span>AI Career Advisor</span>
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            Get elite admissions counsel from our virtual veteran expert. Click any question card to launch an immediate advisory discussion.
          </p>
        </div>

        {/* Suggestion Starter Cards */}
        <div className="space-y-3 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Suggested Questions</h3>
          <div className="grid grid-cols-1 gap-3">
            {STARTER_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.q)}
                disabled={loading}
                className="text-left bg-white border border-slate-100 hover:border-indigo-200 p-4 rounded-xl shadow-sm transition-all relative group flex justify-between items-center cursor-pointer scale-100 hover:scale-[1.01]"
              >
                <div className="space-y-1 pr-6">
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors uppercase tracking-wider font-mono">
                    {p.title}
                  </h4>
                  <p className="text-[11px] text-slate-450 truncate max-w-xs">{p.q}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-350 group-hover:text-indigo-500 transform group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: AI Chat Window */}
      <div className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col h-[600px] overflow-hidden">
        
        {/* Chat Banner bar */}
        <div className="bg-slate-900 text-white p-4.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-indigo-500 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">Elite Admissions Counselor</h3>
              <p className="text-[10px] text-indigo-200 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-indigo-300 animate-pulse" />
                <span>Powered by Gemini 3.5 Flash</span>
              </p>
            </div>
          </div>
        </div>

        {/* Messages Stream */}
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map((m) => {
            const isModel = m.role === "model";
            return (
              <div 
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${isModel ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                {/* Profile icon */}
                <div className={`h-8.5 w-8.5 rounded-lg flex items-center justify-center shrink-0 ${isModel ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-700"}`}>
                  {isModel ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                </div>

                {/* Bubble */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl shadow-xs space-y-1.5 ${isModel ? "bg-white text-slate-800 rounded-tl-none border border-slate-50" : "bg-indigo-600 text-white rounded-tr-none"}`}>
                    {isModel ? (
                      formatReply(m.content)
                    ) : (
                      <p className="text-xs leading-relaxed">{m.content}</p>
                    )}
                  </div>
                  <span className={`text-[9px] text-slate-400 block font-mono ${isModel ? "text-left pl-2" : "text-right pr-2"}`}>
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing/Thinking indic */}
          {loading && (
            <div className="flex gap-3 max-w-[60%] mr-auto">
              <div className="h-8.5 w-8.5 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <Bot className="h-4.5 w-4.5 animate-bounce" />
              </div>
              <div className="bg-white px-4 py-3 border border-slate-50 rounded-2xl rounded-tl-none shadow-xs text-xs text-indigo-600 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                <span className="font-semibold animate-pulse">Counselor is typing...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Trigger segment */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="p-4 border-t border-slate-50 bg-white flex items-center gap-3"
        >
          <input 
            type="text"
            placeholder="Ask about placement metrics, branch pros/cons, best engineering routes..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all font-medium"
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || loading}
            className="h-11 w-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-150 disabled:opacity-50 transition-all disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
