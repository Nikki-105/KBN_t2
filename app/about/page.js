import PageHero from "@/components/PageHero";
import { university, leadership } from "@/lib/siteData";

export const metadata = { title: "About KBNU & Governance | Khaja Bandanawaz University" };

const governance = [
  { role: "Visitor", note: "Hon'ble Governor of Karnataka, per State Act No. 18 of 2018" },
  { role: "Chancellor", note: "Dr. Syed Shah Khusro Hussaini — Presides over vision & university senate" },
  { role: "Pro-Chancellor", note: "Dr. Syed Mustafa Hussaini — Oversees institutional development & growth" },
  { role: "Vice Chancellor", note: "Prof. (Dr.) Ali Raza Moosvi — Chief Academic & Executive Officer" },
  { role: "Registrar", note: "Dr. Ruksar Fatima — Head of University Administration & Governance" },
  { role: "Finance Officer", note: "Oversees university fiscal policy, budgets & audits" },
  { role: "Controller of Examinations", note: "Manages university examinations, evaluations & degrees" },
];

const bodies = [
  "Board of Governors",
  "Board of Management",
  "Academic Council",
  "Finance Committee",
  "Board of Studies (9 Faculties)",
  "Internal Quality Assurance Cell (IQAC)",
  "Research & Innovation Advisory Board",
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="ESTABLISHED 2018 · KARNATAKA ACT NO. 18"
        title="About Khaja Bandanawaz University"
        body="A UGC recognized religious minority university in Kalaburagi, carrying forward a multi-century legacy of learning, Sufi humanism, and academic excellence."
        badge="UGC Approved · Religious Minority Status"
      />

      {/* Main Campus Feature Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-80 sm:h-96 relative group">
          <img
            src="/images/hero_carousel_1.jpg"
            alt="Khaja Bandanawaz University Main Campus"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent p-6 sm:p-8 flex items-end">
            <div className="text-white space-y-1">
              <span className="text-xs font-bold bg-amber-400 text-slate-950 px-3 py-1 rounded">MAIN CAMPUS ARCHITECTURE</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">Rauza-e-Buzurg Campus, Kalaburagi</h3>
              <p className="text-xs sm:text-sm text-slate-200">56,676.57 m² State-of-the-Art Academic Infrastructure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose & Deccani Heritage with Photo Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Our Founding Heritage</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Rooted in Wisdom, Dedicated to <span className="text-emerald-700">Educating Humanity</span>
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
              Khaja Bandanawaz University (KBNU) was established under Karnataka State Act No. 18 of 2018 to deliver world-class higher education across Medicine, Engineering, Nursing, Law, Education, Management, Sciences, Arts, and Languages.
            </p>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
              The university honours the name and ethos of Hazrat Khaja Bandanawaz Gesudaraz, the legendary 14th-century Sufi saint and scholar of Kalaburagi. His teachings emphasized universal love, intellectual pursuit, service to humanity, and social harmony.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md h-64 relative">
              <img
                src="/images/about_heritage.jpg"
                alt="Deccani Sufi Heritage Kalaburagi"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent p-4 flex items-end">
                <span className="text-white text-xs font-bold">Deccani Heritage & Sufi Cultural Center</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
              <h3 className="font-display font-bold text-base text-emerald-800 border-b border-slate-100 pb-2">
                Institutional Facts
              </h3>
              <dl className="space-y-2 text-xs font-medium">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Founded</dt>
                  <dd className="font-bold text-slate-900">{university.founded}</dd>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Legislative Act</dt>
                  <dd className="font-bold text-emerald-700">Karnataka Act 18 of 2018</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Campus Area</dt>
                  <dd className="font-bold text-emerald-800">56,676.57 m²</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Spotlight Grid */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Visionary Officers</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">
              University Leadership
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((l) => (
              <div key={l.name} className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200 uppercase tracking-wider">
                  {l.role}
                </span>
                <h3 className="font-display font-bold text-base text-slate-900 mt-2">{l.name}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Statutory Bodies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Statutory Governance</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">
            Administration & Statutory Bodies
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {governance.map((g) => (
            <div key={g.role} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="font-bold text-emerald-800 text-sm">{g.role}</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{g.note}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-xs">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Statutory Councils & Boards</h3>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {bodies.map((b) => (
              <span key={b} className="text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
