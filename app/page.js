"use client";

import { useState } from "react";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import ProgramRecommender from "@/components/ProgramRecommender";
import { university, stats, faculties, campusFacilities, leadership, admissionsSteps } from "@/lib/siteData";

export default function HomePage() {
  const [activeFacultyTab, setActiveFacultyTab] = useState("all");

  const filteredFaculties = activeFacultyTab === "all"
    ? faculties
    : activeFacultyTab === "medical"
    ? faculties.filter(f => f.slug === "medicine" || f.slug === "nursing")
    : activeFacultyTab === "tech"
    ? faculties.filter(f => f.slug === "engineering" || f.slug === "sciences")
    : activeFacultyTab === "law-biz"
    ? faculties.filter(f => f.slug === "law" || f.slug === "commerce-management" || f.slug === "education")
    : faculties.filter(f => f.slug === "arts-humanities" || f.slug === "languages");

  // Map generated images to relevant campus facilities & faculties
  const facilityImages = {
    "Khaja Bandanawaz Teaching Hospital": "/images/hero_carousel_2.jpg",
    "Central Digital Library & Archives": "/images/hero_carousel_4.jpg",
    "Khaja House of Sports & Fitness": "/images/facility_sports.jpg",
  };

  const facultyImages = {
    "Faculty of Medical Sciences": "/images/faculty_medicine.jpg",
    "Faculty of Engineering & Technology": "/images/hero_carousel_3.jpg",
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen font-body">
      {/* HERO CAROUSEL */}
      <HeroCarousel />

      {/* STATS BAR */}
      <section className="bg-white border-b border-slate-200 py-8 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {stats.map((s) => (
              <div key={s.label} className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <p className="font-display font-extrabold text-2xl text-emerald-800">
                  {s.value}<span className="text-amber-600 text-lg">{s.suffix}</span>
                </p>
                <p className="text-[11px] font-bold text-slate-900 mt-0.5 uppercase tracking-wider">
                  {s.label}
                </p>
                <p className="text-[10px] text-slate-500 font-medium truncate">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & VISION SECTION WITH IMAGE */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">University Vision</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                Heritage of Knowledge & Service
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Khaja Bandanawaz University carries forward a multi-century tradition of learning, clinical healthcare, and character building in North Karnataka.
              </p>
              <blockquote className="bg-white border-l-4 border-emerald-700 p-5 rounded-r-xl text-slate-700 font-serif italic text-base leading-relaxed border-slate-200 border-t border-b border-r shadow-xs">
                "Knowledge, in KBNU's founding tradition, begins with reading and is carried forward by the pen — sitting at the core of teaching, learning, and clinical care."
              </blockquote>
            </div>

            {/* Campus Photo Card */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 rounded-2xl overflow-hidden shadow-md border border-slate-200 h-64 relative group">
                <img
                  src="/images/hero_carousel_1.jpg"
                  alt="KBNU Main Building Arch"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-5 flex items-end">
                  <div>
                    <span className="text-xs font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded">MAIN CAMPUS</span>
                    <h3 className="text-white font-bold text-lg mt-1">Khaja Bandanawaz University, Kalaburagi</h3>
                  </div>
                </div>
              </div>

              {leadership.slice(0, 2).map((l) => (
                <div key={l.name} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase tracking-wider">
                    {l.role}
                  </span>
                  <h3 className="font-display font-bold text-sm text-slate-900 mt-2">{l.name}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{l.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURED 9 FACULTIES GRID WITH IMAGES */}
      <section id="faculties" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-2">Academic Offerings</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
            Explore 9 Faculties & 50+ Degree Programs
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Select a discipline below to view available undergraduate, postgraduate, and diploma options.
          </p>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Faculties (9)" },
              { id: "medical", label: "Medicine & Nursing" },
              { id: "tech", label: "Engineering & Science" },
              { id: "law-biz", label: "Law, Management & Edu" },
              { id: "arts-lang", label: "Arts & Languages" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFacultyTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeFacultyTab === tab.id
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Faculties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculties.map((f) => {
            const hasImage = facultyImages[f.name];
            return (
              <div
                key={f.slug}
                className="bg-white border border-slate-200 hover:border-emerald-600 rounded-xl overflow-hidden transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                {hasImage && (
                  <div className="h-44 overflow-hidden relative">
                    <img src={hasImage} alt={f.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold text-slate-900 bg-amber-300 px-2.5 py-0.5 rounded shadow-xs">
                        {f.badge}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  {!hasImage && (
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold text-slate-800 bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded">
                        {f.badge}
                      </span>
                      <span className="text-xs text-emerald-700 font-semibold">{f.short}</span>
                    </div>
                  )}

                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {f.name}
                  </h3>
                  <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                    {f.summary}
                  </p>

                  {/* Programs Tag List */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {f.programs.map((p) => (
                        <span key={p} className="text-[11px] bg-slate-50 border border-slate-200 text-slate-700 px-2 py-0.5 rounded font-medium">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-2 flex items-center justify-between">
                  <Link
                    href={`/academics#${f.slug}`}
                    className="text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Program Details →
                  </Link>
                  <Link
                    href="/admissions"
                    className="text-[11px] bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded border border-emerald-200 transition-colors"
                  >
                    Apply
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CAMPUS FACILITIES WITH IMAGES */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Campus Infrastructure</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">
              Facilities & Teaching Hospital
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campusFacilities.map((fac) => {
              const facImage = facilityImages[fac.title];
              return (
                <div
                  key={fac.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  {facImage && (
                    <div className="h-44 overflow-hidden relative">
                      <img src={facImage} alt={fac.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      <span className="absolute top-3 left-3 text-[10px] font-bold text-white bg-emerald-700 px-2.5 py-0.5 rounded shadow-xs">
                        {fac.tag}
                      </span>
                    </div>
                  )}
                  <div className="p-5">
                    {!facImage && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded uppercase">
                        {fac.tag}
                      </span>
                    )}
                    <h3 className="font-display font-bold text-lg text-slate-900 mb-1">{fac.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{fac.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI RECOMMENDER */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">AI Program Assistant</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Find Your Program Match
          </h2>
          <p className="text-slate-600 text-xs mt-1">
            Describe your interests to get custom course suggestions.
          </p>
        </div>
        <ProgramRecommender />
      </section>

      {/* ADMISSIONS ROADMAP */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Admissions Process</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">
              5 Steps to Apply
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {admissionsSteps.map((s) => (
              <div key={s.step} className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-xs">
                <span className="font-display font-bold text-2xl text-emerald-700 block mb-1">{s.step}</span>
                <h3 className="font-bold text-sm text-slate-900 mb-1">{s.title}</h3>
                <p className="text-xs text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-3 rounded-lg text-sm shadow-xs"
            >
              <span>Start Online Application</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
