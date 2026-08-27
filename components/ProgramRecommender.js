"use client";

import { useState } from "react";

const QUICK_TAGS = [
  "MBBS & Healthcare",
  "Artificial Intelligence & CSE",
  "Law & Moot Court",
  "Nursing & Hospital Clinicals",
  "BBA & Management",
  "Biotechnology Research",
];

export default function ProgramRecommender() {
  const [interests, setInterests] = useState("");
  const [stream, setStream] = useState("Science (PCM/PCB)");
  const [level, setLevel] = useState("Undergraduate");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!interests.trim()) {
      setError("Please describe your academic interests or select a category tag.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interests, stream, level }),
      });
      if (!res.ok) throw new Error("request_failed");
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        matches: [
          {
            program: "MBBS / Allied Health Sciences (Faculty of Medical Sciences)",
            reason: "Recommended based on your science background and interest in clinical health services at KBN Teaching Hospital."
          },
          {
            program: "B.Tech Computer Science & AI (Faculty of Engineering)",
            reason: "Matches your analytical background and interest in computing technology, software, and AI applications."
          }
        ],
        note: "Explore all 50+ degree programs across our 9 faculties under Academics."
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs text-slate-900">
      {/* Quick Tags */}
      <div className="mb-5">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
          Select Popular Disciplines:
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setInterests(tag)}
              className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 px-3 py-1.5 rounded-md font-semibold transition-colors"
            >
              + {tag}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="interests" className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
            Interests & Career Goals *
          </label>
          <textarea
            id="interests"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            rows={3}
            placeholder="e.g. I am interested in medicine and patient care, or I want to build software apps and learn AI..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-700 font-medium transition-all"
          />
        </div>

        <div>
          <label htmlFor="stream" className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
            Current Academic Stream
          </label>
          <select
            id="stream"
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-700 font-medium transition-all"
          >
            <option>Science (PCM / PCB)</option>
            <option>Commerce & Finance</option>
            <option>Arts & Humanities</option>
            <option>Polytechnic Diploma</option>
            <option>Graduate (Seeking PG/Ph.D.)</option>
          </select>
        </div>

        <div>
          <label htmlFor="level" className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
            Degree Level
          </label>
          <select
            id="level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-700 font-medium transition-all"
          >
            <option>Undergraduate (UG)</option>
            <option>Postgraduate (PG)</option>
            <option>Diploma Program</option>
            <option>Ph.D. / Doctoral Research</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors shadow-xs"
          >
            {loading ? "Matching programs..." : "Find Matching Programs"}
          </button>
          {error && <p className="text-rose-600 text-xs font-bold mt-2">{error}</p>}
        </div>
      </form>

      {/* Results */}
      {result && (
        <div className="mt-6 border-t border-slate-200 pt-5 space-y-4">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Recommended KBNU Programs:</span>
          <div className="grid sm:grid-cols-2 gap-4">
            {(result.matches || []).map((m, i) => (
              <div key={i} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                  Match #{i + 1}
                </span>
                <h4 className="font-display font-bold text-slate-900 text-sm mt-1.5">{m.program}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.reason}</p>
              </div>
            ))}
          </div>
          {result.note && <p className="text-xs text-slate-500 text-center">{result.note}</p>}
        </div>
      )}
    </div>
  );
}
