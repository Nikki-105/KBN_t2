import PageHero from "@/components/PageHero";
import Link from "next/link";
import { university, admissionsSteps } from "@/lib/siteData";

export const metadata = { title: "Admissions 2026-2027 | Khaja Bandanawaz University" };

export default function AdmissionsPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow="ACADEMIC YEAR 2026 - 2027"
        title="Admissions & Application Portal"
        body="Join Khaja Bandanawaz University across 50+ undergraduate, postgraduate, diploma, and Ph.D. degree offerings."
        badge="Applications Open for 2026-27 Session"
      />

      {/* Main Feature Admissions Desk Banner Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-80 sm:h-96 relative group">
          <img
            src="/images/admissions_counseling.jpg"
            alt="KBNU Admissions Counseling Office Desk"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent p-6 sm:p-8 flex items-end">
            <div className="text-white space-y-1">
              <span className="text-xs font-bold bg-emerald-600 text-white px-3 py-1 rounded">ADMISSION COUNSELING CENTER</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">In-Person & Online Application Guidance</h3>
              <p className="text-xs sm:text-sm text-slate-200">Our academic counselors are available Monday through Saturday to guide program selection & eligibility verification.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Steps Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Guided Admission Journey</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">
            5 Simple Steps to Enroll
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {admissionsSteps.map((s) => (
            <div
              key={s.step}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="font-display font-black text-3xl text-emerald-700 block mb-2">
                  {s.step}
                </span>
                <h3 className="font-display font-bold text-sm text-slate-900 mb-1">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Counselors Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
              Official University Admission Desk
            </span>
            <h3 className="font-display font-extrabold text-2xl text-slate-900">Start Your Application</h3>
            <p className="text-xs text-slate-600 font-medium max-w-lg mx-auto">
              Need assistance selecting a course or verifying entrance exam cutoffs? Contact our admissions counselors directly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs font-medium">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <span className="text-emerald-800 font-bold block">Admissions Hotline</span>
              <p className="text-slate-900 text-base font-bold">{university.phone}</p>
              <p className="text-slate-500 text-[11px]">Mon - Sat: 9:00 AM - 5:00 PM</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <span className="text-emerald-800 font-bold block">Email Inquiries</span>
              <p className="text-slate-900 text-base font-bold">{university.email}</p>
              <p className="text-slate-500 text-[11px]">Responses within 24 business hours</p>
            </div>
          </div>

          <div className="text-center pt-2">
            <a
              href={`mailto:${university.email}?subject=Admission%20Inquiry%202026-27`}
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-lg text-xs transition-colors shadow-xs"
            >
              <span>Submit Admission Inquiry Email</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
