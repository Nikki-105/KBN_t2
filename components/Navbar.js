"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { university, faculties } from "@/lib/siteData";
import SearchModal from "@/components/SearchModal";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics", mega: true },
  { href: "/admissions", label: "Admissions" },
  { href: "/research", label: "Research" },
  { href: "/student-life", label: "Campus Life" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-200 ${
          scrolled ? "border-slate-200 shadow-sm py-3" : "border-slate-100 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-display font-bold text-xl shadow-sm group-hover:bg-emerald-800 transition-colors">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg text-slate-900 tracking-tight leading-none group-hover:text-emerald-700 transition-colors">
                  {university.shortName} Kalaburagi
                </span>
                <span className="text-[11px] font-medium text-slate-500 mt-1">
                  {university.name}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
              {NAV_LINKS.map((link) =>
                link.mega ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className="text-sm font-semibold text-slate-700 hover:text-emerald-700 py-2 flex items-center gap-1 transition-colors"
                    >
                      {link.label}
                      <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </Link>

                    {/* Mega Dropdown */}
                    {megaOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[600px] animate-in fade-in duration-150">
                        <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-5 grid grid-cols-2 gap-3">
                          <div className="col-span-2 pb-2 mb-1 border-b border-slate-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Academic Faculties</span>
                            <Link href="/academics" className="text-xs font-semibold text-emerald-700 hover:underline">
                              All Programs →
                            </Link>
                          </div>
                          {faculties.map((f) => (
                            <Link
                              key={f.slug}
                              href={`/academics#${f.slug}`}
                              className="p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all"
                            >
                              <p className="text-xs font-bold text-slate-900">{f.name}</p>
                              <p className="text-[11px] text-slate-500 mt-0.5 truncate">{f.programs.slice(0, 2).join(" · ")}</p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-semibold text-slate-700 hover:text-emerald-700 py-2 transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search</span>
                <kbd className="bg-white text-slate-500 text-[10px] px-1.5 py-0.5 rounded border border-slate-200 font-mono">⌘K</kbd>
              </button>

              <Link
                href="/admissions"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors shadow-xs"
              >
                Apply Now
              </Link>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
            <button
              onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
              className="w-full text-left bg-slate-100 text-slate-600 px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between"
            >
              <span>Search site...</span>
              <kbd className="bg-white text-slate-500 text-[10px] px-1.5 py-0.5 rounded border">⌘K</kbd>
            </button>
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
