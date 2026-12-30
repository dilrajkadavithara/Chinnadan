import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Septic Tank Cleaning Cost Kochi FAQ — ₹4,500/Load Explained",
  description: "Septic tank cleaning price, charges, rate, service time, emergency response — all your Kochi septic cleaning questions answered. KMC-approved rates, licensed operator. Call +91 62388 04932.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    url: "/faq",
  },
};

const FAQ_SECTIONS = [
  {
    id: "faq-pricing",
    title: "Pricing and payment",
    items: [
      { q: "How much does septic tank cleaning cost in Kochi?", a: "Residential rate is up to ₹4,500 per load — the maximum approved by Kochi Municipal Corporation under Bylaw 2022. A standard home tank usually needs one load. Commercial, apartment, and monthly-contract customers qualify for volume discounts." },
      { q: "What does \"per load\" mean?", a: "One load is one full tanker visit — approximately 5,000 litres of usable collection space. Most residential septic tanks clean in one load. Larger tanks, long-overdue tanks with compacted sludge, or homes needing both septic and soak pit cleanup may require multiple loads at the same per-load rate." },
      { q: "Are there hidden fees?", a: "No. The ₹4,500 per load rate includes arrival, access assessment, extraction, tank inspection, licensed disposal, site cleanup, and a GST-compliant invoice. If an unexpected second load is needed, we tell you and confirm before continuing." },
      { q: "How can I pay?", a: "Cash, UPI (GPay, PhonePe, Paytm), bank transfer (NEFT/IMPS), or card. Invoice provided for every payment method." },
    ]
  },
  {
    id: "faq-service",
    title: "Service and process",
    items: [
      { q: "How long does septic tank cleaning take?", a: "A standard residential tank: 45–90 minutes. Apartment or large commercial systems: 2–4 hours or multiple visits depending on size." },
      { q: "What do you inspect during cleaning?", a: "Tank walls for cracks, inlet and outlet pipes for blockage, baffles for damage, access cover for sealing integrity, and joints for root intrusion." },
      { q: "Do you also clean soak pits?", a: "Yes. Soak pits are a separate system from septic tanks and often need cleaning at the same time. A failed soak pit is a common hidden cause of \"the septic tank keeps overflowing\"." },
      { q: "Will the cleaning smell bad afterwards?", a: "During cleaning and for 1–2 hours after, yes — septic work has unavoidable odour. We minimize it with sealed hoses and proper cover techniques. By evening, you should notice nothing." },
    ]
  },
  {
    id: "faq-emergency",
    title: "Emergency and scheduling",
    items: [
      { q: "Are you really available 24 hours?", a: "Yes. Septic emergencies — overflowing tanks, backups, blocked soak pits — don't wait for business hours. Call any time. Typical response: 15–60 minutes depending on area." },
      { q: "What's the fastest way to book?", a: "Phone call. Most bookings confirm in five minutes including arrival window. WhatsApp works too (5–15 minute response)." },
      { q: "Do I need to be home during the cleaning?", a: "Someone over 18 should be present to approve the load count and sign the invoice. It can be you, a family member, or a designated representative." },
    ]
  },
  {
    id: "faq-compliance",
    title: "Licensing and compliance",
    items: [
      { q: "Are you licensed?", a: "Yes. Kochi Municipal Corporation License KMCSW2025133, issued under the Septage Management & Maintenance Bylaw 2022. Verifiable on the Corporation's site at mykochi.lsgkerala.gov.in." },
      { q: "Where does the collected waste go?", a: "To Corporation-designated disposal sites, as required under the 2022 Bylaw. Licensed disposal is mandatory for licensed operators — no roadside ditches or unauthorized ground." },
      { q: "Why does licensing matter?", a: "Licensed operators are accountable to the Corporation — we can't dump illegally or overcharge without consequence. Unlicensed operators offer none of that." },
    ]
  }
];

export default function FAQPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "FAQ", href: "/faq" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Frequently asked questions about septic tank cleaning in Kerala
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              The questions we&apos;re asked most often, grouped by theme. For anything not covered here, call {BRAND.phone} or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Jump Nav */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 overflow-x-auto">
        <div className="container mx-auto px-4 flex gap-6 whitespace-nowrap scrollbar-hide justify-center">
          {FAQ_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[10px] font-black uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors py-2 px-4 rounded-full hover:bg-gray-50 bg-white border border-gray-100 shadow-sm"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-24 max-w-5xl">
        <div className="space-y-32">
          {FAQ_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-32">
              <h2 className="text-3xl font-black text-brand-primary mb-12 flex items-center gap-6">
                {section.title}
                <div className="h-0.5 flex-grow bg-brand-amber/20" />
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {section.items.map((item, i) => (
                  <div key={i} className="space-y-4">
                    <h3 className="text-lg md:text-xl font-bold text-brand-primary leading-tight">
                      {item.q}
                    </h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-32 p-12 rounded-3xl bg-brand-gray-dark text-white text-center">
          <h2 className="text-3xl font-black mb-6 italic text-brand-amber">Still have questions?</h2>
          <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
            The fastest answer is a phone call or WhatsApp. We&apos;re happy to talk through specifics for your property or contract.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={BRAND.phoneTel} className="primary-button py-4 px-10">Call {BRAND.phone}</a>
            <a href={BRAND.whatsapp} className="whatsapp-button py-4 px-10">WhatsApp</a>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${BRAND.domain}/faq#webpage`,
                "url": `${BRAND.domain}/faq`,
                "name": "FAQ — Chinnadan Septic Services",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN"
              },
              {
                "@type": "FAQPage",
                "mainEntity": FAQ_SECTIONS.flatMap(s => s.items).map(item => ({
                  "@type": "Question",
                  "name": item.q,
                  "acceptedAnswer": { "@type": "Answer", "text": item.a }
                }))
              }
            ]
          })
        }}
      />
    </div>
  );
}
