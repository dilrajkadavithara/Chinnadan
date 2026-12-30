import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import Form from "@/components/Form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Chinnadan Septic Services | 24-Hour | +91 62388 04932",
  description: "Call or WhatsApp Chinnadan Septic Services at +91 62388 04932 — 24-hour licensed septic cleaning across Ernakulam.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "Contact", href: "/contact" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Contact Chinnadan Septic Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              We&apos;re available 24 hours, every day, across all seven service areas. The fastest way to reach us is a call or WhatsApp — most jobs are confirmed within five minutes on the phone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          {/* Emergency Notice */}
          <div className="mb-20 bg-brand-amber p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 shadow-xl shadow-brand-amber/20 border-4 border-white animate-pulse-subtle">
            <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-xl font-black text-brand-primary uppercase tracking-tight">Emergency septic, sewage, or STP failure?</h2>
              <p className="text-brand-primary font-bold">Call, don&apos;t email. <strong className="text-2xl">{BRAND.phone}</strong> — we answer at any hour.</p>
            </div>
            <a href={BRAND.phoneTel} className="primary-button bg-brand-primary text-white border-brand-primary ml-auto whitespace-nowrap px-10 py-4">Call Now</a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-3xl font-black text-brand-primary">Find our office</h2>
                <div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 relative">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(BRAND.address.street + " " + BRAND.address.locality + " Ernakulam")}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Chinnadan Septic Services Office Location"
                  ></iframe>
                </div>
                <p className="text-sm text-gray-400 italic font-medium">
                  Note: Office visits are welcome, but call ahead as we&apos;re often out on jobs.
                </p>
              </div>

              <div className="p-10 rounded-3xl bg-brand-gray-light border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-brand-primary uppercase tracking-tight">Direct Contacts</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-brand-secondary shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Phone (24 Hours)</p>
                      <a href={BRAND.phoneTel} className="text-lg font-black text-brand-primary">{BRAND.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-brand-whatsapp shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">WhatsApp</p>
                      <a href={BRAND.whatsapp} className="text-lg font-black text-brand-whatsapp">{BRAND.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-brand-primary shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email</p>
                      <a href={`mailto:${BRAND.email}`} className="text-lg font-black text-brand-primary">{BRAND.email}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-black text-brand-primary">Prefer to send a message?</h2>
              <Form />
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": `${BRAND.domain}/contact#webpage`,
                "url": `${BRAND.domain}/contact`,
                "name": "Contact Chinnadan Septic Services",
                "description": "24-hour contact information for Chinnadan Septic Services, licensed by Kochi Municipal Corporation.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN",
                "mainEntity": { "@id": `${BRAND.domain}/#business` }
              }
            ]
          })
        }}
      />
    </div>
  );
}
