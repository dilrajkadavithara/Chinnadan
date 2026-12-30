import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import Breadcrumb from "@/components/Breadcrumb";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Septic Tank Cleaning Services Kochi — ₹4,500/Load, 24-Hour",
  description: "Licensed septic tank cleaning, soak pit, STP maintenance, sewage, grease trap & drain services across Kochi & Ernakulam. ₹4,500/load Corporation rate. KMC License KMCSW2025133. Call 62388 04932.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "Services", href: "/services" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Our services — licensed septage, sanitation, and drainage across Ernakulam
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Chinnadan Septic Services handles every sanitation task common to Kerala homes and businesses — from a single residential septic tank cleanup to monthly STP maintenance for a 40-unit apartment complex in Kakkanad. Every job is performed under Kochi Municipal Corporation License <strong className="text-brand-primary">{BRAND.license.number}</strong>, with corporation-approved pricing, licensed disposal at designated sites, and a GST-compliant invoice on completion.
            </p>
          </div>
        </div>
      </section>

      {/* Jump Nav */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 overflow-x-auto">
        <div className="container mx-auto px-4 flex gap-6 whitespace-nowrap scrollbar-hide">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.anchor}`}
              className="text-xs font-black uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors hover:underline"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Service Sections */}
      <div className="divide-y divide-gray-100">
        {SERVICES.map((s, index) => (
          <section key={s.id} id={s.anchor} className={`py-24 ${index % 2 === 1 ? 'bg-brand-gray-light/50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className="flex flex-col lg:flex-row gap-16">
                <div className="lg:w-3/5 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-black text-brand-primary">{s.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-brand-amber pl-6">
                      {s.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="prose prose-slate max-w-none">
                      {/* These would ideally be fetched from a more detailed services-data.ts, 
                          but for this run I'll hardcode based on site_copy.md content sections */}
                      {s.id === 'septic-tank-cleaning' && (
                        <>
                          <p>Residential and commercial septic tanks across Kochi and Ernakulam are cleaned using our Kochi Municipal Corporation-licensed vacuum tanker (Mahindra, KL-45-L-9677, below 6000L capacity). We handle routine maintenance, emergency overflows, and pre-monsoon preventive cleaning.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Arrival, tank location, and access assessment</li>
                            <li>Full sludge and liquid extraction with vacuum tanker</li>
                            <li>Tank inspection for cracks, root intrusion, and baffle damage</li>
                            <li>Surface cleaning and sealing of the access cover</li>
                            <li>Licensed disposal at Corporation-designated sites</li>
                            <li>GST-compliant invoice with our KMC license number</li>
                          </ul>
                          <div className="mt-8 p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                            <h4 className="font-bold text-brand-primary mb-2">Pricing</h4>
                            <p className="text-sm text-gray-600">Residential septic tank cleaning is priced at the corporation-approved maximum of <strong className="text-brand-primary text-lg">₹4,500 per load</strong>. Commercial and apartment customers qualify for volume discounts.</p>
                          </div>
                        </>
                      )}
                      
                      {s.id === 'soak-pit-cleaning' && (
                        <>
                          <p>Soak pits are a separate system from septic tanks — they handle the liquid effluent after solid separation. A failing soak pit is often the hidden cause of &ldquo;the septic tank keeps overflowing.&rdquo; We clean residential and commercial soak pits across all our service areas.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Soak pit access and safety check</li>
                            <li>Liquid and sediment extraction</li>
                            <li>Pit wall and base inspection for damage or collapse</li>
                            <li>Restoration recommendations if the pit is failing</li>
                            <li>Cleanup and site restoration</li>
                          </ul>
                        </>
                      )}

                      {s.id === 'stp-maintenance' && (
                        <>
                          <p>Sewage Treatment Plant (STP) maintenance keeps apartment complexes, commercial buildings, and gated communities in Kochi and Ernakulam compliant with Kerala Pollution Control Board norms and resident expectations. Chinnadan services STPs ranging from 10 KLD (small apartment blocks) to 150+ KLD (large residential complexes and commercial parks) across all seven of our service areas.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Scheduled desludging of settling and aeration tanks</li>
                            <li>Biological media inspection and bacterial dosing</li>
                            <li>Pump and blower health check with performance logs</li>
                            <li>Odour control and chemical dosing calibration</li>
                            <li>Discharge water quality visual check and sample collection</li>
                            <li>Compliance log for building associations and audits</li>
                            <li>Licensed sludge disposal at Corporation-approved sites</li>
                          </ul>
                          <div className="mt-8 p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                            <h4 className="font-bold text-brand-primary mb-2">AMC contracts available</h4>
                            <p className="text-sm text-gray-600">Monthly, quarterly, and annual STP maintenance contracts are available for buildings of 20+ units. Contract pricing typically works out significantly cheaper than per-visit billing — and gives residents a predictable schedule. Call <strong className="text-brand-primary">{BRAND.phone}</strong> for an on-site assessment and quote.</p>
                          </div>
                        </>
                      )}

                      {s.id === 'sewage-tank-cleaning' && (
                        <>
                          <p>Sewage tank cleaning covers the larger holding, pumping, and sump tanks found in apartment complexes, hostels, hospitals, hotels, and institutional buildings across Kochi and Ernakulam. These tanks handle significantly higher volumes than residential septic systems — a single apartment block&apos;s sewage sump may hold 10,000 to 50,000 litres, and overflow events risk basement flooding, equipment damage, and health hazards.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Pre-service site survey — access, confined-space clearance, residents notification</li>
                            <li>Full liquid and sludge extraction with our vacuum tanker</li>
                            <li>Tank wall inspection for cracks, root intrusion, or baffle damage</li>
                            <li>Pump chamber cleaning and float-switch check</li>
                            <li>Odour neutralisation and surface disinfection on completion</li>
                            <li>Licensed disposal at Kochi Corporation-approved sites with manifest</li>
                            <li>GST-compliant invoice with KMC license number for building records</li>
                          </ul>
                          <div className="mt-8 p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                            <h4 className="font-bold text-brand-primary mb-2">Emergency and scheduled service</h4>
                            <p className="text-sm text-gray-600">We handle both scheduled sewage tank maintenance (quarterly / half-yearly) and emergency overflow response — 24 hours, every day across Vyttila, Maradu, Kakkanad and all our service areas. Multiple-load jobs and oversized tanks are quoted after an on-site assessment.</p>
                          </div>
                        </>
                      )}

                      {s.id === 'grease-trap-cleaning' && (
                        <>
                          <p>Restaurants, hotels, hospital kitchens, catering operations, and food courts in Kochi are required to install and regularly maintain grease traps (FOG interceptors) under Kerala Pollution Control Board norms and Kochi Corporation drainage bylaws. A poorly maintained grease trap causes drain blockages, foul odours, kitchen downtime, and — most seriously — penalty notices from the Corporation.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Full extraction of accumulated fats, oils, grease, and food solids</li>
                            <li>Interior wall scraping and high-pressure wash of baffles</li>
                            <li>Inlet and outlet pipe check for grease build-up</li>
                            <li>Trap re-filling with clean water and operational handover</li>
                            <li>Service log entry for your FSSAI / Corporation compliance file</li>
                            <li>Scheduled visits — weekly, fortnightly, or monthly depending on kitchen volume</li>
                            <li>Licensed grease waste disposal — no illegal drain discharge</li>
                          </ul>
                          <div className="mt-8 p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                            <h4 className="font-bold text-brand-primary mb-2">Commercial AMC rates</h4>
                            <p className="text-sm text-gray-600">Most of our restaurant customers are on monthly or fortnightly contracts, which keeps the kitchen draining smoothly and provides a documented compliance trail. We&apos;re happy to assess your trap size and kitchen volume, then quote. Call <strong className="text-brand-primary">{BRAND.phone}</strong> or WhatsApp for a site visit.</p>
                          </div>
                        </>
                      )}

                      {s.id === 'drain-sewer-cleaning' && (
                        <>
                          <p>Blocked kitchen drains, slow bathroom flows, backed-up external sewer lines, and manhole overflows are among the most common calls we take — often as 24-hour emergencies. Chinnadan clears residential and commercial drains across Vyttila, Maradu, Thrippunithura, Udayamperoor, Mulanthuruthy, Chottanikkara, and Kakkanad using vacuum extraction and, where needed, manual rodding.</p>
                          <h3 className="text-xl font-bold text-brand-primary mt-8 mb-4">What&apos;s included</h3>
                          <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li>Diagnosis of the blockage location and probable cause</li>
                            <li>Mechanical clearance of accessible blockages (hair, grease, debris, roots)</li>
                            <li>Vacuum extraction of standing sewage and backed-up water</li>
                            <li>Sewer line flushing to restore normal flow</li>
                            <li>Visual inspection of exposed line sections for cracks or collapse</li>
                            <li>Recommendations if a deeper structural issue is likely (collapsed line, root ingress)</li>
                            <li>Site cleanup and disinfection on completion</li>
                          </ul>
                          <div className="mt-8 p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                            <h4 className="font-bold text-brand-primary mb-2">Common underlying issues</h4>
                            <p className="text-sm text-gray-600">A persistent kitchen or bathroom blockage is frequently a symptom of a full septic tank, a failing soak pit, or a collapsed outer sewer line — not just a clog at the fixture. We&apos;ll tell you honestly if the drain cleaning is a short-term fix versus if the tank needs cleaning or the soak pit needs restoration. Call <strong className="text-brand-primary">{BRAND.phone}</strong> for a same-day visit.</p>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <a href={BRAND.phoneTel} className="primary-button px-8">
                        Call {BRAND.phone}
                      </a>
                      <a href={BRAND.whatsapp} className="whatsapp-button px-8">
                        WhatsApp for Quote
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/5">
                  <div className="sticky top-32 space-y-8">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                      <Image
                        src={s.id === 'septic-tank-cleaning' || s.id === 'soak-pit-cleaning' ? '/assets/chinnadan-team-septic-cleaning-kochi.jpg' : '/assets/chinnadan-septic-tanker-kochi.jpg'}
                        alt={`${s.title} by Chinnadan Septic Services in Kochi & Ernakulam — Kochi Corporation licensed operator`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                      <h4 className="text-xl font-black text-brand-primary mb-6">Request a Service</h4>
                      <QuickQuoteForm location={`services_page_${s.id}`} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Page-bottom CTA */}
      <section className="py-24 bg-brand-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-black">Not sure which service you need?</h2>
            <p className="text-xl text-white/80 font-medium">
              Send us a photo on WhatsApp and we&apos;ll tell you what it is, what it&apos;ll take, and what it&apos;ll cost. No pressure, no upsells.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <a href={BRAND.phoneTel} className="primary-button text-lg py-5 px-10">
                Call {BRAND.phone}
              </a>
              <a href={BRAND.whatsapp} className="whatsapp-button text-lg py-5 px-10 bg-white text-brand-whatsapp border-2 border-white hover:bg-gray-50">
                WhatsApp Photo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${BRAND.domain}/services#webpage`,
                "url": `${BRAND.domain}/services`,
                "name": "Services — Septic, Soak Pit, STP, Drain | Chinnadan Kochi",
                "description": "Full septic tank cleaning, soak pit, STP maintenance, sewage, grease trap, drain cleaning across Ernakulam.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN",
                "breadcrumb": { "@id": `${BRAND.domain}/services#breadcrumb` }
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${BRAND.domain}/services#breadcrumb`,
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND.domain },
                  { "@type": "ListItem", "position": 2, "name": "Services", "item": `${BRAND.domain}/services` }
                ]
              },
              {
                "@type": "ItemList",
                "@id": `${BRAND.domain}/services#services-list`,
                "name": "Septic and sanitation services",
                "itemListElement": SERVICES.map((s, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "item": {
                    "@type": "Service",
                    "name": s.title,
                    "provider": { "@id": `${BRAND.domain}/#business` },
                    "areaServed": [
                      { "@type": "City", "name": "Kochi" },
                      { "@type": "City", "name": "Ernakulam" }
                    ],
                    "url": `${BRAND.domain}/services#${s.anchor}`
                  }
                }))
              }
            ]
          })
        }}
      />
    </div>
  );
}
