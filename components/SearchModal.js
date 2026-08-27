"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Fuse from "fuse.js";
import { searchIndex } from "@/lib/siteData";

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const fuse = useMemo(
    () =>
      new Fuse(searchIndex, {
        keys: [
          { name: "title", weight: 0.5 },
          { name: "body", weight: 0.3 },
          { name: "section", weight: 0.2 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    []
  );

  const results = useMemo(() => {
    if (!query.trim()) return searchIndex.slice(0, 6);
    return fuse.search(query).slice(0, 8).map((r) => r.item);
  }, [query, fuse]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
    else setQuery("");
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white border border-slate-300 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-slate-900"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 bg-slate-50">
          <svg className="w-5 h-5 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type MBBS, B.Tech, Hostels, Fees, Research..."
            className="flex-1 bg-transparent outline-none text-slate-900 placeholder-slate-400 text-sm sm:text-base py-1 font-medium"
          />
          <button
            onClick={onClose}
            className="text-[11px] text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg px-2 py-1 font-mono font-bold bg-white"
          >
            ESC
          </button>
        </div>

        <ul className="max-h-96 overflow-y-auto py-2 px-2 divide-y divide-slate-100">
          {results.length === 0 && (
            <li className="px-4 py-8 text-xs text-slate-500 text-center font-medium">
              No results found for "{query}". Try searching for <span className="text-emerald-700 font-bold">MBBS</span>, <span className="text-emerald-700 font-bold">B.Tech</span>, or <span className="text-emerald-700 font-bold">Law</span>.
            </li>
          )}
          {results.map((r) => (
            <li key={r.title}>
              <a
                href={r.url}
                onClick={onClose}
                className="flex flex-col gap-1 p-3.5 rounded-2xl hover:bg-slate-50 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                    {r.section}
                  </span>
                  <span className="text-xs text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    Visit →
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {r.title}
                </span>
                <span className="text-xs text-slate-500 font-medium line-clamp-1">{r.body}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-medium flex items-center justify-between">
          <span>Search KBNU site content & programs</span>
          <span className="text-emerald-800 font-bold">Use ↑↓ arrows to navigate</span>
        </div>
      </div>
    </div>
  );
}
