import PageHero from "@/components/PageHero";
import { researchAreas } from "@/lib/siteData";

export const metadata = { title: "Research & Innovation | Khaja Bandanawaz University" };

export default function ResearchPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="SCHOLARSHIP & INNOVATION"
        title="Research at KBNU"
        body="Interdisciplinary research spanning regional public healthcare, artificial intelligence, renewable energy, and Deccani Sufi intellectual heritage."
        badge="Accredited Research Centers & Grants"
      />

      {/* Research Lab Banner Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-80 sm:h-96 relative group">
          <img
            src="/images/research_lab.jpg"
            alt="Advanced Bio-Medical Research Lab KBNU"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent p-6 sm:p-8 flex items-end">
            <div className="text-white space-y-1">
              <span className="text-xs font-bold bg-amber-400 text-slate-950 px-3 py-1 rounded">ADVANCED RESEARCH LAB</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">Bio-Medical & Computing Research Center</h3>
              <p className="text-xs sm:text-sm text-slate-200">Equipped with electron microscopy, DNA sequencing machinery, and AI diagnostic software</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Core Thrust Areas</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">
            Pioneering Research Initiatives
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {researchAreas.map((r, i) => (
            <div
              key={r.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-extrabold text-slate-900 bg-amber-200 px-2.5 py-0.5 rounded uppercase">
                  Thrust Area 0{i + 1}
                </span>
                <h3 className="font-display font-bold text-xl text-slate-900 mt-3">{r.title}</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed font-medium">{r.body}</p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-100 text-xs text-emerald-700 font-bold flex items-center justify-between">
                <span>Active Research Grants & Papers</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
