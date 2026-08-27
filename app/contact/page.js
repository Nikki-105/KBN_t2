import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { university } from "@/lib/siteData";

export const metadata = { title: "Contact Us & Campus Location | Khaja Bandanawaz University" };

export default function ContactPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact Khaja Bandanawaz University"
        body="Have questions about admissions, clinical hospital services, academic programs or campus visits? Reach out to our offices directly."
        badge="Kalaburagi, Karnataka, India"
      />

      {/* Contact Main Campus Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-72 sm:h-80 relative group">
          <img
            src="/images/hero_carousel_1.jpg"
            alt="Khaja Bandanawaz University Campus Gate"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent p-6 sm:p-8 flex items-end">
            <div className="text-white space-y-1">
              <span className="text-xs font-bold bg-amber-400 text-slate-950 px-3 py-1 rounded">CAMPUS DIRECTORY & MAP</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">Rauza-e-Buzurg, Kalaburagi 585104</h3>
              <p className="text-xs sm:text-sm text-slate-200">Admissions Desk, Teaching Hospital & Administrative Offices</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Direct Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Direct Office Directory</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">
              Reach Out to KBNU
            </h2>

            <div className="space-y-3 text-sm font-medium">
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
                <span className="text-emerald-800 font-bold block mb-1">📍 Campus Address</span>
                <p className="text-slate-700 leading-relaxed">{university.address}</p>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
                <span className="text-emerald-800 font-bold block mb-1">📞 Telephone Helplines</span>
                <p className="text-slate-700">Admissions: <a href={`tel:${university.phone}`} className="font-bold text-emerald-800 hover:underline">{university.phone}</a></p>
                <p className="text-slate-700 mt-1">Teaching Hospital Emergency: <a href={`tel:${university.helpline}`} className="font-bold text-emerald-800 hover:underline">{university.helpline}</a></p>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
                <span className="text-amber-800 font-bold block mb-1">✉️ Email Contacts</span>
                <p className="text-slate-700">Admissions: <a href={`mailto:${university.email}`} className="font-bold text-amber-800 hover:underline">{university.email}</a></p>
                <p className="text-slate-700 mt-1">General Office: <a href={`mailto:${university.officialEmail}`} className="font-bold text-amber-800 hover:underline">{university.officialEmail}</a></p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
