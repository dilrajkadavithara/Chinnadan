"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { SERVICE_AREAS } from "@/lib/areas-data";

export default function QuickQuoteForm({ location }: { location: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic phone validation for India
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setStatus("submitting");

    const formData = {
      phone,
      serviceArea: area,
      serviceNeeded: service,
      form_location: location,
      _subject: `New Quote Request from ${area} - ${service}`,
    };

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        (window as any).gtag?.('event', 'form_submit', { form_location: location });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-brand-primary p-6 rounded-xl text-white animate-in zoom-in duration-300">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white rounded-full p-1 text-brand-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h4 className="text-lg font-black leading-tight">Request Sent</h4>
        </div>
        <p className="text-sm opacity-90 leading-relaxed font-medium">
          Thanks. We&apos;ll call you back within 30 minutes at the number you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border-t-4 border-t-brand-amber border-x border-b border-gray-200 shadow-xl shadow-black/20 space-y-4">
      <div>
        <label htmlFor={`phone-${location}`} className="block text-sm font-medium text-gray-700 mb-1.5">
          Phone number *
        </label>
        <input
          id={`phone-${location}`}
          type="tel"
          required
          placeholder="e.g. 9876543210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm font-bold focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`area-${location}`} className="block text-sm font-medium text-gray-700 mb-1.5">
            Service area
          </label>
          <select
            id={`area-${location}`}
            required
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm font-bold focus:ring-2 focus:ring-brand-primary outline-none appearance-none"
          >
            <option value="">Select Locality</option>
            {SERVICE_AREAS.map(a => <option key={a.slug} value={a.name}>{a.name}</option>)}
            <option value="Outside Area">Outside These Areas</option>
          </select>
        </div>
        <div>
          <label htmlFor={`service-${location}`} className="block text-sm font-medium text-gray-700 mb-1.5">
            Service needed
          </label>
          <select
            id={`service-${location}`}
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm font-bold focus:ring-2 focus:ring-brand-primary outline-none appearance-none"
          >
            <option value="">Select Service</option>
            {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
            <option value="Unsure">Not Sure / Other</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="primary-button w-full py-4 mt-2"
      >
        {status === "submitting" ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
          </span>
        ) : (
          "Request Callback"
        )}
      </button>

      {status === "error" && (
        <p className="text-red-600 text-xs font-bold text-center mt-2" aria-live="polite">
          Something went wrong. Please call <a href={BRAND.phoneTel} className="underline">{BRAND.phone}</a> directly.
        </p>
      )}
    </form>
  );
}
