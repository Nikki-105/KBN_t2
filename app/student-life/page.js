import PageHero from "@/components/PageHero";
import { campusFacilities } from "@/lib/siteData";

export const metadata = { title: "Campus Life & Facilities | Khaja Bandanawaz University" };

const facilityImages = {
  "Khaja Bandanawaz Teaching Hospital": "/images/hero_carousel_2.jpg",
  "Central Digital Library & Archives": "/images/hero_carousel_4.jpg",
  "Khaja House of Sports & Fitness": "/images/facility_sports.jpg",
};

export default function StudentLifePage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="VIBRANT CAMPUS COMMUNITY"
        title="Student Life at KBNU"
        body="Experience a holistic campus lifecycle equipped with modern hostels, sports stadium, digital central library, wellness center, and student clubs."
        badge="56,676 m² Modern Campus Infrastructure"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Life Beyond Classrooms</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">
            Campus Amenities & Facilities
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campusFacilities.map((fac) => {
            const img = facilityImages[fac.title];
            return (
              <div
                key={fac.title}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                {img ? (
                  <div className="h-48 overflow-hidden relative">
                    <img src={img} alt={fac.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-3 left-3 text-[10px] font-bold text-white bg-emerald-700 px-2 py-0.5 rounded">
                      {fac.tag}
                    </span>
                  </div>
                ) : (
                  <div className="p-4 bg-emerald-50 border-b border-emerald-100">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                      {fac.tag}
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-1">{fac.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{fac.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
