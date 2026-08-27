import Link from "next/link";
import { university, faculties } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hospital Callout Banner */}
        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-lg flex-shrink-0">
              🏥
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Khaja Bandanawaz Teaching Hospital</h4>
              <p className="text-xs text-slate-400">24/7 Clinical Emergency Services & Community Healthcare</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <a href={`tel:${university.helpline}`} className="bg-emerald-700 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-colors">
              Hospital: {university.helpline}
            </a>
            <a href={`tel:${university.phone}`} className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg transition-colors">
              Admissions: {university.phone}
            </a>
          </div>
        </div>

        {/* Structured 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800 text-xs">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-emerald-700 text-white flex items-center justify-center font-bold text-base">
                K
              </div>
              <h3 className="font-display font-bold text-base text-white">
                {university.name}
              </h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Established under Karnataka State Act No. 18 of 2018. Religious minority university in Kalaburagi, Karnataka.
            </p>
            <p className="text-slate-400 pt-1">
              📍 {university.address}
            </p>
          </div>

          {/* Faculties */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Academic Faculties</h4>
            <ul className="space-y-2 text-slate-400">
              {faculties.slice(0, 5).map((f) => (
                <li key={f.slug}>
                  <Link href={`/academics#${f.slug}`} className="hover:text-white transition-colors">
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About KBNU</Link></li>
              <li><Link href="/admissions" className="hover:text-white transition-colors">Admissions 2026-27</Link></li>
              <li><Link href="/research" className="hover:text-white transition-colors">Research Thrusts</Link></li>
              <li><Link href="/student-life" className="hover:text-white transition-colors">Campus Hostels & Life</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Directory</Link></li>
            </ul>
          </div>

          {/* Statutory Details */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Statutory Accreditations</h4>
            <div className="space-y-2">
              <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                <span className="text-emerald-400 font-bold block">UGC Recognized</span>
                <span className="text-slate-400 text-[11px]">Section 2(f) State Minority University</span>
              </div>
              <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                <span className="text-amber-400 font-bold block">Council Approvals</span>
                <span className="text-slate-400 text-[11px]">INC, BCI, NCTE Approved Programs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {university.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="/about" className="hover:text-slate-400">Terms of Use</Link>
            <Link href="/contact" className="hover:text-slate-400">Grievance Redressal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
