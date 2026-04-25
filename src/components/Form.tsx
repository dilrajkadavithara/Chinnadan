"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { SERVICE_AREAS } from "@/lib/areas-data";

export default function Form() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    serviceArea: "",
    serviceNeeded: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT) {
      console.warn("Formspree endpoint is missing. Please set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env");
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          ...formData,
          form_location: "contact_page",
          _subject: `New Lead: ${formData.serviceArea} - ${formData.serviceNeeded}`
        }),
      });

      if (response.ok) {
        setStatus("success");
        (window as any).gtag?.('event', 'form_submit', { form_location: 'contact_page' });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-brand-primary p-12 rounded-3xl text-white text-center animate-in zoom-in duration-500 shadow-2xl">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-8 text-brand-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h2 className="text-3xl font-black mb-4">Message Sent Successfully</h2>
        <p className="text-lg opacity-90 leading-relaxed max-w-sm mx-auto">
          Thanks. We&apos;ll call you back within 30 minutes at the number you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-2xl space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-brand-gray-dark mb-3 block px-1">Name (Optional)</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none font-bold transition-all"
            placeholder="Your Name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-xs font-black uppercase tracking-widest text-brand-gray-dark mb-3 block px-1">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none font-bold transition-all"
            placeholder="10-digit mobile number"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="area" className="text-xs font-black uppercase tracking-widest text-brand-gray-dark mb-3 block px-1">Service Area</label>
          <select
            id="area"
            required
            value={formData.serviceArea}
            onChange={(e) => setFormData({...formData, serviceArea: e.target.value})}
            className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none font-bold appearance-none cursor-pointer transition-all"
          >
            <option value="">Select Locality</option>
            {SERVICE_AREAS.map(a => <option key={a.slug} value={a.name}>{a.name}</option>)}
            <option value="Outside Area">Outside These Areas</option>
          </select>
        </div>
        <div>
          <label htmlFor="service" className="text-xs font-black uppercase tracking-widest text-brand-gray-dark mb-3 block px-1">Service Needed</label>
          <select
            id="service"
            required
            value={formData.serviceNeeded}
            onChange={(e) => setFormData({...formData, serviceNeeded: e.target.value})}
            className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none font-bold appearance-none cursor-pointer transition-all"
          >
            <option value="">Select Service</option>
            {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
            <option value="Unsure">Not sure — let&apos;s discuss</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-xs font-black uppercase tracking-widest text-brand-gray-dark mb-3 block px-1">Message (Optional)</label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none font-bold transition-all resize-none"
          placeholder="Describe your requirement..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="primary-button w-full py-5 text-lg"
      >
        {status === "submitting" ? "Sending Request..." : "Request a Quote"}
      </button>

      {status === "error" && (
        <p className="text-red-600 font-bold text-center mt-4">
          Something went wrong. Please call <a href={BRAND.phoneTel} className="underline">{BRAND.phone}</a> directly.
        </p>
      )}

      <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">
        We respond to all requests within 2–3 hours. For emergencies, call now.
      </p>
    </form>
  );
}
