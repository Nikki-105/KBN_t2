import PageHero from "@/components/PageHero";
import Link from "next/link";
import { faculties } from "@/lib/siteData";

export const metadata = { title: "Academics & 9 Faculties | Khaja Bandanawaz University" };

const facultyImages = {
  medicine: "/images/faculty_medicine.jpg",
  engineering: "/images/hero_carousel_3.jpg",
  nursing: "/images/hero_carousel_2.jpg",
  sciences: "/images/hero_carousel_4.jpg",
};

export default function AcademicsPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="9 FACULTIES · 50+ DEGREE PROGRAMS"
        title="Academic Faculties & Programs"
        body="Comprehensive undergraduate, postgraduate, diploma and doctoral degrees integrated with clinical healthcare, high-tech labs, and accredited curricula."
        badge="UGC Recognized · INC, BCI, NCTE Approved"
      />

      {/* Main Faculties Index */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {faculties.map((f, index) => {
          const img = facultyImages[f.slug];
          return (
            <div
              key={f.slug}
              id={f.slug}
              className="scroll-mt-28 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {img && (
                  <div className="lg:w-80 w-full h-56 rounded-xl overflow-hidden shadow-xs flex-shrink-0">
                    <img src={img} alt={f.name} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-900 bg-amber-200 px-2.5 py-0.5 rounded">
                      Faculty 0{index + 1}
                    </span>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
                      {f.badge}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                    {f.name}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {f.summary}
                  </p>
                  <p className="text-slate-500 text-xs italic">
                    {f.details}
                  </p>

                  <div className="pt-2">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Offered Programs:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {f.programs.map((prog) => (
                        <div key={prog} className="bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-xs font-semibold text-slate-800">
                          <span className="text-emerald-700 mr-1 font-bold">✓</span>
                          {prog}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3">
                    <Link
                      href="/admissions"
                      className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition-colors"
                    >
                      Apply for {f.short} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
