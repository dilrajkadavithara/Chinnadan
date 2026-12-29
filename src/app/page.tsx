import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { SERVICE_AREAS } from "@/lib/areas-data";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import PriceCallout from "@/components/PriceCallout";
import LicenseCallout from "@/components/LicenseCallout";

export const metadata: Metadata = {
  title: {
    absolute: "Septic Tank Cleaning Kochi | Licensed KMC Operator | Chinnadan",
  },
  description: "Licensed septic tank cleaning in Kochi & Ernakulam at the Kochi Corporation-approved rate of ₹4,500/load. 24-hour service across Vyttila, Maradu, Thrippunithura & more. KMC License KMCSW2025133.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Septic Tank Cleaning Kochi | Licensed KMC Operator | Chinnadan",
    description: "Licensed septic tank cleaning in Kochi & Ernakulam. ₹4,500/load Corporation-approved rate. 24-hour service. KMC License KMCSW2025133.",
    url: BRAND.domain,
    images: [{ url: "/assets/og-home.jpg", width: 1200, height: 630, alt: "Chinnadan Septic Services — Licensed Kochi Corporation Operator" }],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero — minimal, two-column, brand-forward */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f1d35 0%, #1e293b 35%, #133348 70%, #0a1c2c 100%)",
        }}
      >
        {/* Color depth — radial blobs */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 900px 700px at 0% 0%, rgba(0, 74, 153, 0.55), transparent 60%), radial-gradient(ellipse 800px 600px at 100% 100%, rgba(0, 122, 138, 0.42), transparent 55%)",
          }}
          aria-hidden="true"
        />
        {/* Subtle dot pattern — adds texture without noise */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,1) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-center">

            {/* Left column — brand, H1, bullets, CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              {/* Brand display — visually dominant */}
              <div>
                <div className="text-5xl sm:text-6xl md:text-[4.5rem] lg:text-[5.5rem] font-medium text-white tracking-tight leading-[0.95]">
                  Chinnadan
                </div>
                <div className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem] font-medium text-brand-amber tracking-tight leading-tight mt-2">
                  Septic Services
                </div>
              </div>

              {/* H1 — SEO-rich positioning */}
              <h1 className="text-2xl sm:text-3xl md:text-[2rem] lg:text-[2.25rem] text-white/90 font-medium leading-[1.2] max-w-xl mx-auto lg:mx-0 tracking-tight">
                Kochi Corporation licensed septic tank cleaning in Kochi &amp; Ernakulam.
              </h1>

              {/* Bullet value propositions */}
              <ul className="space-y-3 pt-1 inline-block lg:block text-left">
                <li className="flex items-start gap-3.5">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-brand-amber/15 ring-1 ring-brand-amber/30 flex items-center justify-center" aria-hidden="true">
                    <svg className="text-brand-amber" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="text-base text-white/80 leading-relaxed">
                    Service at <span className="text-white font-medium">Corporation-approved rates</span> &mdash; no hidden charges
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-brand-amber/15 ring-1 ring-brand-amber/30 flex items-center justify-center" aria-hidden="true">
                    <svg className="text-brand-amber" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="text-base text-white/80 leading-relaxed">
                    <span className="text-white font-medium">24/7 emergency response</span> across Ernakulam district
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-brand-amber/15 ring-1 ring-brand-amber/30 flex items-center justify-center" aria-hidden="true">
                    <svg className="text-brand-amber" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="text-base text-white/80 leading-relaxed">
                    <span className="text-white font-medium">Licensed disposal</span> with proper invoicing on every job
                  </span>
                </li>
              </ul>

              {/* Primary CTA + subtle WhatsApp link */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 justify-center lg:justify-start">
                <a
                  href={BRAND.phoneTel}
                  className="primary-button px-8 py-4 text-base"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call {BRAND.phone}
                </a>
                <a
                  href={BRAND.whatsapp}
                  className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-2 group"
                >
                  or WhatsApp us
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

            </div>

            {/* Right column — proof image + callback form */}
            <div className="lg:col-span-5 space-y-6">
              {/* Hero proof shot — actual Chinnadan tanker in action */}
              <div className="relative rounded-2xl overflow-hidden ring-1 ring-white/10 aspect-[5/2]">
                <Image
                  src="/assets/chinnadan-septic-tanker-kochi.jpg"
                  alt="Chinnadan Septic Services vacuum tanker performing septic tank cleaning in Kochi, Kerala"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Callback form */}
              <div>
                <div className="mb-5">
                  <h2 className="text-lg font-semibold text-white tracking-tight mb-1">
                    Request a callback
                  </h2>
                  <p className="text-xs text-white/50 uppercase tracking-[0.2em] font-medium">
                    Average response in 5 minutes
                  </p>
                </div>
                <QuickQuoteForm location="home_hero" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust bar — proof stats just below hero */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-black text-brand-primary leading-none tracking-tight">KMC</span>
              <span className="text-xs md:text-sm text-gray-500 mt-2 leading-snug">
                Licensed by <Link href="/about" className="text-brand-primary font-semibold hover:underline">Kochi Corporation</Link><br />
                <span className="text-gray-400">{BRAND.license.number}</span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-black text-brand-primary leading-none tracking-tight">24/7</span>
              <span className="text-xs md:text-sm text-gray-500 mt-2 leading-snug">
                Emergency dispatch<br />
                <span className="text-gray-400">Day or night, every day</span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-black text-brand-primary leading-none tracking-tight">₹4,500</span>
              <span className="text-xs md:text-sm text-gray-500 mt-2 leading-snug">
                <Link href="/pricing" className="text-brand-primary font-semibold hover:underline">Approved rate</Link><br />
                <span className="text-gray-400">Per load — no markup</span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-black text-brand-primary leading-none tracking-tight">7</span>
              <span className="text-xs md:text-sm text-gray-500 mt-2 leading-snug">
                <Link href="/service-areas" className="text-brand-primary font-semibold hover:underline">Localities served</Link><br />
                <span className="text-gray-400">Across Ernakulam district</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Proof block — verifiable license + real team in action */}
      <section className="py-16 md:py-20 bg-brand-gray-light border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">

            {/* License card */}
            <a
              href="/assets/kmc_license.pdf"
              target="_blank"
              rel="noopener"
              className="group block"
            >
              <div className="relative aspect-[5/3] rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm group-hover:shadow-xl transition-shadow">
                <Image
                  src="/assets/kmc_license.jpg"
                  alt="Kochi Corporation license KMCSW2025133 issued to Chinnadan Septic Services for septic tank cleaning"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="text-base font-bold text-brand-primary">Verified KMC license</p>
                <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest group-hover:underline">
                  View document &rarr;
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                Issued under the Kochi Corporation Septage Management &amp; Maintenance Bylaw 2022. License number{" "}
                <span className="font-semibold text-brand-primary">{BRAND.license.number}</span>.
              </p>
            </a>

            {/* Team in action */}
            <div>
              <div className="relative aspect-[5/3] rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <Image
                  src="/assets/chinnadan-team-septic-cleaning-kochi.jpg"
                  alt="Chinnadan Septic Services team performing professional septic tank cleaning in Kochi with licensed Mahindra vacuum tanker"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="text-base font-bold text-brand-primary">Real team, real work</p>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  KL-45-L-9677
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                Trained operators carrying out septic tank cleaning across Ernakulam &mdash; uniformed, equipped, on schedule. No subcontracting, no surprises.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white" id="services">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl font-black text-brand-primary mb-6">Septic Tank Cleaning &amp; Sanitation Services in Kochi</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              From a blocked residential septic tank at 2am to monthly STP maintenance for a 40-unit apartment complex in Kakkanad — Chinnadan delivers professional septic tank cleaning across Kochi, Ernakulam, and surrounding areas. Every service operates under our <Link href="/about" className="text-brand-primary font-semibold hover:underline">{BRAND.license.authority} license</Link>, with corporation-approved pricing and proper invoicing on every job.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:border-brand-primary transition-all duration-300">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm border border-gray-100 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"></path><path d="M12 2v20"></path></svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-brand-primary">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {s.shortDescription}
                </p>
                <Link href={`/services#${s.anchor}`} className="inline-flex items-center gap-2 text-sm font-black text-brand-secondary hover:translate-x-1 transition-transform">
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center font-mono text-[20vw] font-black select-none whitespace-nowrap">
          SERVICE AREAS MAP
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl font-black mb-6">Septic Tank Cleaning Across Ernakulam</h2>
            <p className="text-lg text-white/80 leading-relaxed font-medium">
              Chinnadan provides licensed septic tank cleaning across seven Ernakulam localities — a focused service area means faster response times and deeper local knowledge of Kochi-area properties, from heritage homes in Thrippunithura to apartment STPs in Kakkanad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_AREAS.map((a) => (
              <Link 
                key={a.slug} 
                href={`/service-areas/${a.slug}`}
                className="group bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white hover:text-brand-primary transition-all duration-300"
              >
                <h3 className="text-lg font-black mb-1">{a.name}</h3>
                <p className="text-xs opacity-70 group-hover:opacity-100 font-medium">
                  {a.description.split('.')[0]}
                </p>
              </Link>
            ))}
            <div className="bg-brand-amber text-brand-gray-dark p-6 rounded-xl border border-white/10 flex flex-col justify-center">
              <h3 className="text-lg font-black mb-1">Don&apos;t see your area?</h3>
              <p className="text-xs font-bold leading-tight">Call {BRAND.phone} — we may still be able to help.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Transparency */}
      <section className="py-24 bg-white" id="pricing">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-16">
            <div className="lg:w-3/5 space-y-8">
              <h2 className="text-4xl font-black text-brand-primary">Corporation-Approved Pricing — No Surprises</h2>
              <div className="prose prose-slate text-gray-600 space-y-6">
                <p className="text-lg leading-relaxed">
                  Kochi Municipal Corporation has set the approved maximum rate for septage collection at <strong className="text-brand-primary font-black">₹4,500 per load</strong> under the Septage Management & Maintenance Bylaw 2022. We operate under License <strong className="font-bold">{BRAND.license.number}</strong> and charge at or below that rate — never above it.
                </p>
                <p className="text-gray-500 font-medium">
                  Residential properties pay the corporation-approved maximum (up to ₹4,500 per load, with the exact figure on your invoice). Apartment complexes, commercial properties, and monthly-contract customers qualify for negotiated volume discounts.
                </p>
                <p className="text-gray-500">
                  Every job comes with a proper invoice showing the rate as a line item, our KMC license number, and GST details where applicable. We don&apos;t offer &ldquo;cash discount for no receipt&rdquo; — that practice is typically associated with unlicensed operators and illegal dumping.
                </p>
              </div>
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link href="/pricing" className="outline-button py-4 px-8">
                  View Full Pricing Detail
                </Link>
                <a href={BRAND.phoneTel} className="primary-button py-4 px-8">
                  Get custom quote for apartments
                </a>
              </div>
            </div>
            
            <div className="lg:w-2/5 w-full flex flex-col gap-8">
              <PriceCallout />
              <LicenseCallout />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-brand-gray-light border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-brand-primary mb-6 tracking-tight">How It Works — Simple, Fast, Documented</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Call or WhatsApp",
                text: "Reach us at +91 62388 04932 any hour, day or night. We confirm scope, pricing, and time slot on the call. No pressure, no hidden add-ons."
              },
              {
                step: "02",
                title: "We Arrive On Time",
                text: "Licensed vacuum tanker (KL-45-L-9677), trained team, proper safety gear. We respect your property and clean up after ourselves."
              },
              {
                step: "03",
                title: "Clean, Disposed, Invoiced",
                text: "Full cleaning, licensed disposal at Corporation-designated sites, and a GST-compliant invoice on completion. Proper proof of service for your records."
              }
            ].map((item, i) => (
              <div key={i} className="relative p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                <span className="absolute -top-6 -left-2 text-7xl font-black text-brand-primary/5 select-none">{item.step}</span>
                <h3 className="text-xl font-extrabold mb-4 text-brand-primary relative z-10">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-black text-brand-primary mb-4 leading-tight">Frequently Asked Questions</h2>
                <p className="text-gray-500 font-medium">Common questions about septic cleaning cost, timing, and service areas in Ernakulam.</p>
              </div>
              <Link href="/faq" className="text-brand-secondary font-black hover:underline whitespace-nowrap mb-2">
                See all FAQs →
              </Link>
            </div>

            <div className="space-y-4">
              {[
                { q: "How much does septic tank cleaning cost in Kochi?", a: `Residential rate is up to ₹${BRAND.rate.residentialMaxPerLoad.toLocaleString('en-IN')} per load — the maximum approved by Kochi Municipal Corporation under Bylaw 2022. Call +91 62388 04932 for a specific quote.` },
                { q: "Is septic tank cleaning mandatory in Kerala?", a: "There is no fixed legal cleaning frequency for private residences, but Kochi Municipal Corporation regulates disposal of septage under Bylaw 2022. Periodic cleaning prevents overflow, soak-pit damage, groundwater contamination, and expensive structural repairs — and only licensed operators can legally dispose of the waste." },
                { q: "Is a soak pit mandatory with a septic tank?", a: "Under Kerala building norms and Kochi Municipal Corporation guidelines, most residential septic tanks require an associated soak pit or secondary soakage system. Fixing the tank without addressing a failed soak pit rarely solves overflow problems." },
                { q: "Are you really available 24 hours?", a: "Yes. Septic emergencies don't wait for business hours. We take calls and dispatch teams around the clock for overflows and backups." },
                { q: "Do you provide AMC for apartment STP maintenance?", a: "Yes. Monthly, quarterly, and annual contracts are available for buildings of 20+ units. This typically proves significantly cheaper for building associations than per-visit billing." },
                { q: "How do I verify your license?", a: `Our license number is ${BRAND.license.number}. It is printed on every invoice, displayed on our tanker, and verifiable on the Kochi Municipal Corporation site at mykochi.lsgkerala.gov.in.` }
              ].map((item, i) => (
                <details key={i} className="group border border-gray-100 rounded-xl bg-gray-50/50">
                  <summary className="list-none p-6 flex items-center justify-between cursor-pointer font-bold text-brand-primary hover:bg-gray-50 transition-colors">
                    {item.q}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-open:rotate-180 transition-transform text-brand-amber text-brand-amber"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </summary>
                  <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-secondary opacity-20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">Need septic service today?</h2>
            <p className="text-xl text-white/80 font-medium">
              We&apos;re available now — 24 hours, every day. One call settles everything: rate, time slot, arrival window.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <a href={BRAND.phoneTel} className="primary-button text-lg py-5 px-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                Call {BRAND.phone}
              </a>
              <a href={BRAND.whatsapp} className="whatsapp-button text-lg py-5 px-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3z" /></svg>
                WhatsApp Now
              </a>
            </div>
            <p className="text-white/60 text-sm font-bold uppercase tracking-widest pt-8 border-t border-white/10 max-w-xs mx-auto">
              Ready to serve Vyttila, Kakkanad & more
            </p>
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
                "@type": "WebSite",
                "@id": `${BRAND.domain}/#website`,
                "url": BRAND.domain,
                "name": BRAND.name,
                "description": "Licensed septic tank cleaning in Kochi and Ernakulam district",
                "publisher": { "@id": `${BRAND.domain}/#organization` },
                "inLanguage": "en-IN"
              },
              {
                "@type": "Organization",
                "@id": `${BRAND.domain}/#organization`,
                "name": BRAND.name,
                "url": BRAND.domain,
                "logo": `${BRAND.domain}/assets/kmc_license.jpg`,
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": BRAND.whatsappNumber,
                  "contactType": "customer service",
                  "areaServed": "IN",
                  "availableLanguage": ["en", "ml"]
                }
              },
              {
                "@type": "WebPage",
                "@id": `${BRAND.domain}/#webpage`,
                "url": BRAND.domain,
                "name": "Chinnadan Septic Services — Licensed 24-Hour Septic Cleaning Kochi",
                "description": "Licensed 24-hour septic tank cleaning in Kochi & Ernakulam. KMC-approved rate ₹4,500/load.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "about": { "@id": `${BRAND.domain}/#business` },
                "inLanguage": "en-IN"
              },
              {
                "@type": ["LocalBusiness", "ProfessionalService"],
                "@id": `${BRAND.domain}/#business`,
                "name": BRAND.name,
                "alternateName": BRAND.shortName,
                "description": "Licensed 24-hour septic tank cleaning, soak pit cleaning, and sewage tank cleaning across Ernakulam. Operating under Kochi Municipal Corporation License KMCSW2025133.",
                "url": BRAND.domain,
                "telephone": BRAND.whatsappNumber,
                "email": BRAND.email,
                "image": `${BRAND.domain}/assets/kmc_license.jpg`,
                "priceRange": "₹₹",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": BRAND.address.street,
                  "addressLocality": "Udayamperoor",
                  "addressRegion": "Kerala",
                  "postalCode": BRAND.address.postalCode,
                  "addressCountry": "IN"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 9.9384,
                  "longitude": 76.3573
                },
                "openingHoursSpecification": [{
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                  "opens": "00:00",
                  "closes": "23:59"
                }],
                "areaServed": BRAND.serviceAreas.map((area) => ({
                  "@type": "City",
                  "name": area,
                  "containedInPlace": "Ernakulam, Kerala, India"
                })),
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Septic & Sewage Services",
                  "itemListElement": [
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Septic Tank Cleaning" }, "priceSpecification": { "@type": "UnitPriceSpecification", "priceCurrency": "INR", "price": BRAND.rate.residentialMaxPerLoad, "unitText": "per load", "description": "Corporation-approved maximum rate per load for residential" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Soak Pit Cleaning" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "STP Maintenance" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sewage Tank Cleaning" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Grease Trap Cleaning" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Drain and Sewer Cleaning" } }
                  ]
                },
                "identifier": [{
                  "@type": "PropertyValue",
                  "name": "Kochi Municipal Corporation License",
                  "value": BRAND.license.number,
                  "description": BRAND.license.bylaw
                }],
                "founder": { "@type": "Person", "name": "Vysakh Das" }
              },
              {
                "@type": "FAQPage",
                "@id": `${BRAND.domain}/#faq-home`,
                "mainEntity": [
                  { "@type": "Question", "name": "How much does septic tank cleaning cost in Kochi?", "acceptedAnswer": { "@type": "Answer", "text": `Residential rate is up to ₹${BRAND.rate.residentialMaxPerLoad.toLocaleString("en-IN")} per load — the maximum approved by Kochi Municipal Corporation under Bylaw 2022. Call +91 62388 04932 for a specific quote.` } },
                  { "@type": "Question", "name": "Is septic tank cleaning mandatory in Kerala?", "acceptedAnswer": { "@type": "Answer", "text": "There is no fixed legal cleaning frequency for private residences, but Kochi Municipal Corporation regulates disposal of septage under Bylaw 2022. Periodic cleaning prevents overflow, soak-pit damage, groundwater contamination, and expensive structural repairs — and only licensed operators can legally dispose of the waste." } },
                  { "@type": "Question", "name": "Is a soak pit mandatory with a septic tank?", "acceptedAnswer": { "@type": "Answer", "text": "Under Kerala building norms and Kochi Municipal Corporation guidelines, most residential septic tanks require an associated soak pit or secondary soakage system." } },
                  { "@type": "Question", "name": "Are you really available 24 hours?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Septic emergencies don't wait for business hours. We take calls and dispatch teams around the clock for overflows and backups." } },
                  { "@type": "Question", "name": "Do you provide AMC for apartment STP maintenance?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Monthly, quarterly, and annual contracts are available for buildings of 20+ units. This typically proves significantly cheaper for building associations than per-visit billing." } },
                  { "@type": "Question", "name": "How do I verify your license?", "acceptedAnswer": { "@type": "Answer", "text": `Our license number is ${BRAND.license.number}, verifiable on the Kochi Municipal Corporation site at mykochi.lsgkerala.gov.in.` } }
                ]
              }
            ]
          })
        }}
      />
    </div>
  );
}
