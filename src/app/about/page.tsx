import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import LicenseBadge from "@/components/LicenseBadge";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Chinnadan Septic Services | Licensed KMC Operator Kochi",
  description: "Chinnadan Septic Services — founded by Vysakh Das. Kochi Municipal Corporation License KMCSW2025133. Licensed septic, STP service across Ernakulam.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "About", href: "/about" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              About Chinnadan Septic Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              Chinnadan Septic Services exists because Ernakulam deserves a licensed, transparent, locally-accountable septic cleaning operator. Licensed by Kochi Municipal Corporation ({BRAND.license.number}). Founded in 2025. Operated from our office at Sreemandiram Buildings, Udayamperoor, across seven Ernakulam localities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-black text-brand-primary">Who we are</h2>
                <div className="space-y-8">
                  <div id="vysakh" className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
                    <h3 className="text-2xl font-black text-brand-primary mb-2">{BRAND.founders.licensee.name}</h3>
                    <p className="text-xs font-black uppercase tracking-widest text-brand-secondary mb-4">{BRAND.founders.licensee.role}</p>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Vysakh Das was born and raised in Ernakulam. After years of watching the septic cleaning market in Kerala dominated by unlicensed providers, he decided to build the alternative. In 2025 he obtained the KMC septage collection license ({BRAND.license.number}), acquired a Mahindra vacuum tanker, and began operating Chinnadan Septic Services from Udayamperoor.
                    </p>
                  </div>
                  <div id="dilraj" className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
                    <h3 className="text-2xl font-black text-brand-primary mb-2">{BRAND.founders.digital.name}</h3>
                    <p className="text-xs font-black uppercase tracking-widest text-brand-secondary mb-4">{BRAND.founders.digital.role}</p>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Dilraj handles the business side of Chinnadan — customer calls, scheduling, pricing discussions for commercial and apartment contracts, the website, and the day-to-day operational discipline that keeps the service running consistently.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-3xl font-black text-brand-primary">Six principles we operate by</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { t: "Licensed, always.", d: "Every job under KMC License KMCSW2025133. Licensed disposal at Corporation sites." },
                    { t: "Approved pricing.", d: "Residential jobs at or below ₹4,500. No surprise add-ons mid-job." },
                    { t: "Proper invoicing.", d: "GST-compliant invoices showing rate and license. No black-money deals." },
                    { t: "24-hour availability.", d: "We answer at 3 AM the same way we answer at 3 PM." },
                    { t: "Local accountability.", d: "Based in Udayamperoor. You know where to find us if something goes wrong." },
                    { t: "Environmental compliance.", d: "No illegal dumping in wetlands or roadside ditches." }
                  ].map((p, i) => (
                    <div key={i} className="space-y-2">
                      <h4 className="font-black text-brand-primary flex items-center gap-2">
                        <span className="text-brand-amber">{i+1}.</span> {p.t}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-medium">{p.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <div className="bg-brand-gray-dark p-8 rounded-3xl text-white shelf">
                <h2 className="text-3xl font-black mb-8 text-brand-amber">Our License</h2>
                <div className="relative aspect-[3/4] mb-8 rounded-xl overflow-hidden shadow-2xl border border-white/10">
                   <Image 
                    src="/assets/kmc_license_full.jpg" 
                    alt={`Kochi Municipal Corporation License ${BRAND.license.number}`}
                    fill
                    className="object-contain bg-white"
                   />
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Verified Documentation</p>
                  <p className="text-lg font-black leading-tight text-white">License No. {BRAND.license.number}</p>
                  <p className="text-xs text-gray-400">Issued by Kochi Municipal Corporation under the Septage Management & Maintenance Bylaw 2022. Valid through 31 March 2026.</p>
                  <div className="flex flex-col gap-3 pt-4">
                    <a href={BRAND.license.verifyUrl} target="_blank" rel="noopener" className="primary-button text-sm py-3 justify-between">
                      Verify on Corporation site
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                    <a href="/assets/kmc_license.pdf" className="outline-button border-white text-white hover:bg-white hover:text-brand-gray-dark text-sm py-3 justify-between">
                      Download license (PDF)
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-brand-gray-light border border-gray-200">
                <h2 className="text-2xl font-black text-brand-primary mb-4">The Vehicle</h2>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  Vehicle: <strong>Mahindra vacuum tanker</strong>, registration <strong>{BRAND.vehicle.registration}</strong>. Our tanker is mid-sized, compact enough for tight heritage roads and apartment service lanes, yet powerful enough for full residential extraction in one load.
                </p>
                <div className="mt-6 aspect-video bg-gray-200 rounded-xl border border-dashed border-gray-300 flex items-center justify-center font-mono text-[10px] text-gray-400 p-4 text-center">
                  Placeholder for Tanker Photo ({BRAND.vehicle.registration})
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-primary text-white text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-black italic">Need a licensed partner?</h2>
            <p className="text-lg opacity-80 leading-relaxed font-medium">Whether you&apos;re a homeowner or managing a 100-unit apartment complex, we provide documented, legal service.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={BRAND.phoneTel} className="primary-button text-lg py-5 px-10">Call {BRAND.phone}</a>
              <a href="/contact" className="outline-button border-white text-white hover:bg-white hover:text-brand-gray-dark text-lg py-5 px-10">Contact Us</a>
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
                "@type": "AboutPage",
                "@id": `${BRAND.domain}/about#webpage`,
                "url": `${BRAND.domain}/about`,
                "name": "About Chinnadan Septic Services | Licensed KMC Operator Kochi",
                "description": "Founded by Vysakh Das. Licensed by Kochi Municipal Corporation under Bylaw 2022.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN"
              },
              {
                "@type": "Person",
                "@id": `${BRAND.domain}/about#vysakh`,
                "name": BRAND.founders.licensee.name,
                "jobTitle": BRAND.founders.licensee.role,
                "worksFor": { "@id": `${BRAND.domain}/#organization` }
              }
            ]
          })
        }}
      />
    </div>
  );
}
