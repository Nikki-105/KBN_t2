"use client";

import { useState } from "react";
import { university } from "@/lib/siteData";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", department: "Admissions Office", message: "" });
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${form.department}] Inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`Department: ${form.department}\nPhone: ${form.phone}\nMessage: ${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${university.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-md text-slate-900">
      <div>
        <label htmlFor="name" className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Full Name *</label>
        <input
          id="name"
          required
          placeholder="e.g. Syed Mohammad"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-600 font-medium transition-all"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Email Address *</label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-600 font-medium transition-all"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 90000 00000"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-600 font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="dept" className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Department / Office</label>
        <select
          id="dept"
          value={form.department}
          onChange={(e) => update("department", e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 font-medium transition-all"
        >
          <option>Admissions Office</option>
          <option>Faculty of Medical Sciences & Hospital</option>
          <option>Faculty of Engineering & Technology</option>
          <option>Registrar & Administrative Affairs</option>
          <option>Examination & Evaluation Cell</option>
          <option>Hostel & Student Affairs</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Your Inquiry / Message *</label>
        <textarea
          id="message"
          required
          rows={4}
          placeholder="Please share details about your query or program of interest..."
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-600 font-medium transition-all"
        />
      </div>

      <button
        type="submit"
        className="shimmer-button w-full bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-md hover:scale-[1.01] transition-all duration-300"
      >
        Send Official Inquiry Email
      </button>

      {sent && (
        <p className="text-xs text-emerald-900 bg-emerald-100 border border-emerald-300 p-3 rounded-xl font-medium">
          Opening your email client — if it doesn't open automatically, email us directly at <a href={`mailto:${university.email}`} className="font-bold underline">{university.email}</a>.
        </p>
      )}
    </form>
  );
}
