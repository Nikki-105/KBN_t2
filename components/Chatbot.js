"use client";

import { useEffect, useRef, useState } from "react";

const STARTERS = [
  "What programs are offered in Medical Sciences?",
  "How do I apply for B.Tech Artificial Intelligence?",
  "Tell me about Khaja Teaching Hospital & Hostels",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Assalamu Alaikum! Welcome to Khaja Bandanawaz University. I'm your AI assistant. Ask me anything about our 9 faculties, admissions 2026-27, entrance exams, hostels, or campus life!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((cur) => [...cur, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((cur) => [
        ...cur,
        {
          role: "assistant",
          content:
            "KBNU offers 50+ UG, PG and Diploma programs across 9 faculties (Medicine, Engineering, Nursing, Law, Education, Management, Sciences, Arts, Languages). Contact admissions@kbn.university or call +91 90351 22065 for details.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {open && (
        <div className="mb-4 w-[92vw] max-w-md h-[72vh] max-h-[580px] bg-white border border-slate-300 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 border-b border-emerald-900 px-5 py-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center font-black text-slate-950 text-base shadow-sm">
                K
              </div>
              <div>
                <p className="text-white text-sm font-bold flex items-center gap-2">
                  Ask KBNU AI
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                </p>
                <p className="text-amber-200 text-[10px] font-medium">Online 24/7 · Khaja Bandanawaz University</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Window */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-stone-50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed font-medium ${
                  m.role === "user"
                    ? "ml-auto bg-gradient-to-r from-emerald-700 to-emerald-600 text-white rounded-br-none shadow-sm"
                    : "mr-auto bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-xs"
                }`}
              >
                {m.content}
              </div>
            ))}

            {loading && (
              <div className="mr-auto bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 text-xs text-emerald-800 flex items-center gap-2 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
                <span>KBNU Assistant is typing...</span>
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-col gap-2 pt-2">
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Suggested Quick Questions:</span>
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left text-xs bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 rounded-xl px-3.5 py-2 font-semibold transition-all duration-200"
                  >
                    💡 {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="border-t border-slate-200 p-3 bg-white flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about MBBS, B.Tech, Fees, Hostels..."
              className="flex-1 bg-slate-50 text-slate-900 placeholder-slate-400 rounded-full px-4 py-2.5 text-xs sm:text-sm outline-none border border-slate-300 focus:border-emerald-600 font-medium transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white rounded-full p-2.5 font-bold transition-all shadow-sm"
              aria-label="Send message"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Badge */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative group h-14 w-14 rounded-full bg-gradient-to-br from-emerald-700 via-emerald-600 to-amber-600 border-2 border-amber-300 shadow-xl flex items-center justify-center text-amber-300 hover:scale-110 transition-all duration-300"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full animate-ping" />
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
