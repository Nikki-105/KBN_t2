"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SLIDES = [
  {
    id: 1,
    image: "/images/hero_carousel_1.jpg",
    tag: "ESTABLISHED 2018 · KALABURAGI, KARNATAKA",
    title: "Khaja Bandanawaz University",
    subtitle: "Educating Humanity through Excellence in Medicine, Technology, Law & Research",
    ctaText: "Apply for Admissions 2026-27",
    ctaLink: "/admissions",
    secondaryText: "Explore 9 Faculties",
    secondaryLink: "/academics"
  },
  {
    id: 2,
    image: "/images/hero_carousel_2.jpg",
    tag: "CLINICAL EXCELLENCE & HEALTHCARE",
    title: "1000+ Bed Super-Specialty Teaching Hospital",
    subtitle: "Round-the-clock emergency care, ICUs, and hands-on medical training for MBBS & Nursing students",
    ctaText: "Explore Medical Sciences",
    ctaLink: "/academics#medicine",
    secondaryText: "Hospital Helpline",
    secondaryLink: "/contact"
  },
  {
    id: 3,
    image: "/images/hero_carousel_3.jpg",
    tag: "FUTURE TECH & INNOVATION",
    title: "Faculty of Engineering & Technology",
    subtitle: "Advanced robotics labs, Artificial Intelligence specializations, and industry co-op research",
    ctaText: "Discover B.Tech Programs",
    ctaLink: "/academics#engineering",
    secondaryText: "AI Research",
    secondaryLink: "/research"
  },
  {
    id: 4,
    image: "/images/hero_carousel_4.jpg",
    tag: "RESEARCH & KNOWLEDGE ARCHIVES",
    title: "Central Digital Library & Resource Center",
    subtitle: "Over 100,000 volumes, e-journals, rare Deccani manuscripts, and quiet study zones",
    ctaText: "Explore Campus Facilities",
    ctaLink: "/student-life",
    secondaryText: "Research Thrusts",
    secondaryLink: "/research"
  }
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="relative w-full h-[520px] sm:h-[600px] lg:h-[680px] bg-slate-900 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Images */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image with Dark Vignette Overlay */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-900/30" />

          {/* Slide Text Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-4 sm:space-y-6">
              <span className="inline-block text-xs sm:text-sm font-extrabold bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md animate-in fade-in duration-700">
                {slide.tag}
              </span>

              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-4xl mx-auto shadow-sm">
                {slide.title}
              </h1>

              <p className="text-slate-200 text-sm sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-sm">
                {slide.subtitle}
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={slide.ctaLink}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-lg hover:scale-105"
                >
                  {slide.ctaText} →
                </Link>
                <Link
                  href={slide.secondaryLink}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm border border-white/30 transition-all"
                >
                  {slide.secondaryText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Previous / Next Arrow Controls */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous Slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-all border border-white/30"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next Slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-all border border-white/30"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Carousel Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === current ? "w-8 bg-amber-400" : "w-2.5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
