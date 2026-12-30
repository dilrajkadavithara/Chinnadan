import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import PriceCallout from "@/components/PriceCallout";
import LicenseCallout from "@/components/LicenseCallout";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Septic Tank Cleaning Cost Kochi 2027 | ₹4,500/Load Price List",
  description: "Septic tank cleaning price in Kochi: ₹4,500 per load (KMC-approved maximum rate). Residential, apartment, STP & commercial rates. Licensed KMCSW2025133. Call +91 62388 04932.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    url: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "Pricing", href: "/pricing" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Septic tank cleaning cost in Kochi — the Corporation-approved rate
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Kochi Municipal Corporation has set the approved maximum rate for septage collection at ₹4,500 per load under the Septage Management & Maintenance Bylaw 2022. We operate under License <strong className="text-brand-primary">{BRAND.license.number}</strong> and charge at or below that rate.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            <div className="lg:col-span-2 space-y-16">
              {/* Rate Table */}
              <div className="space-y-8">
                <h2 className="text-3xl font-black text-brand-primary">The rate at a glance</h2>
                <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-brand-gray-dark text-white uppercase tracking-widest text-[10px] font-black">
                      <tr>
                        <th className="px-6 py-4">Service</th>
                        <th className="px-6 py-4">Rate</th>
                        <th className="px-6 py-4">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-bold text-brand-gray-dark">
                      <tr>
                        <td className="px-6 py-5">Residential septic tank cleaning</td>
                        <td className="px-6 py-5 text-brand-primary">₹4,500 per load</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">KMC-approved maximum; typical home = 1 load</td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="px-6 py-5">Soak pit cleaning</td>
                        <td className="px-6 py-5 text-brand-primary">₹4,500 per load</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">Similar per-load rate</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-5">STP maintenance</td>
                        <td className="px-6 py-5 text-brand-secondary italic">Custom quote</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">Based on KLD capacity + frequency</td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="px-6 py-5">Grease trap cleaning</td>
                        <td className="px-6 py-5 text-brand-secondary italic">Custom quote</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">Dependent on trap size</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Load Definition */}
              <div className="space-y-6">
                <h2 className="text-3xl font-black text-brand-primary">How &ldquo;a load&rdquo; is defined</h2>
                <div className="prose prose-slate max-w-none text-gray-600 space-y-4">
                  <p>
                    A load is one full tanker visit. Our {BRAND.vehicle.make} vacuum tanker ({BRAND.vehicle.registration}) has a {BRAND.vehicle.capacity} capacity — approximately 5,000 litres of usable collection space. A standard residential septic tank in a Kerala home holds 4,000–6,000 litres of waste when full; one load usually completes the cleaning.
                  </p>
                  <p>
                    Larger tanks, long-overdue tanks with compacted sludge, or homes needing both septic tank and soak pit cleanup may require multiple loads. <strong>We tell you the expected load count on arrival, after assessing the tank — never after starting work.</strong>
                  </p>
                </div>
              </div>

              {/* What's included / excluded */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
                  <h3 className="text-xl font-black text-brand-primary mb-4">What ₹4,500 includes</h3>
                  <ul className="space-y-3 text-sm text-gray-600 font-medium list-none">
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-600 shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      Full extraction with licensed tanker
                    </li>
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-600 shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      Licensed disposal at KMC sites
                    </li>
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-600 shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      GST-compliant local invoice
                    </li>
                  </ul>
                </div>
                <div className="p-8 rounded-2xl bg-red-50 border border-red-100">
                  <h3 className="text-xl font-black text-red-900 mb-4">What&apos;s NOT included</h3>
                  <ul className="space-y-3 text-sm text-red-800/70 font-medium list-none">
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-400 shrink-0 mt-0.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      Structural tank or pipe repairs
                    </li>
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-400 shrink-0 mt-0.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      Non-septage waste disposal
                    </li>
                    <li className="flex gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-400 shrink-0 mt-0.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      New system installations
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Price by property type — targets long-tail queries */}
              <div className="space-y-6">
                <h2 className="text-3xl font-black text-brand-primary">Septic tank cleaning price by property type</h2>
                <p className="text-gray-600 font-medium">Here is what septic tank cleaning typically costs in Kochi and Ernakulam based on the type of property. All rates below reflect the Kochi Corporation-approved rate card.</p>
                <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-brand-gray-dark text-white uppercase tracking-widest text-[10px] font-black">
                      <tr>
                        <th className="px-6 py-4">Property type</th>
                        <th className="px-6 py-4">Typical cost</th>
                        <th className="px-6 py-4">Loads needed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-bold text-brand-gray-dark">
                      <tr>
                        <td className="px-6 py-5">3-4 BHK home</td>
                        <td className="px-6 py-5 text-brand-primary">₹4,500</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">1 load</td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="px-6 py-5">Villa / large home</td>
                        <td className="px-6 py-5 text-brand-primary">₹9,000 – ₹13,500</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">2-3 loads</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-5">Apartment (10-30 units)</td>
                        <td className="px-6 py-5 text-brand-primary">₹18,000 – ₹36,000</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">4-8 loads</td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="px-6 py-5">Apartment (30+ units)</td>
                        <td className="px-6 py-5 text-brand-secondary italic">Custom quote</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">On-site survey</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-5">STP maintenance AMC</td>
                        <td className="px-6 py-5 text-brand-primary">₹8,000 – ₹25,000/mo</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">Based on KLD</td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="px-6 py-5">Restaurant grease trap</td>
                        <td className="px-6 py-5 text-brand-primary">₹2,500 – ₹6,000</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">Per visit</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-5">Drain / sewer unblocking</td>
                        <td className="px-6 py-5 text-brand-primary">₹1,500 – ₹4,500</td>
                        <td className="px-6 py-5 text-gray-500 font-medium">By severity</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-gray-500 font-medium italic">Volume discounts apply automatically for apartment and commercial customers. Monthly AMC contracts for STPs typically save 30-40% vs per-visit billing.</p>
              </div>

              {/* Competition section */}
              <div className="p-10 rounded-3xl bg-brand-gray-dark text-white space-y-6">
                <h2 className="text-3xl font-black text-brand-amber italic leading-tight">Why competitors quote differently</h2>
                <div className="space-y-4 text-sm font-medium text-gray-300">
                  <p>You may have called competitors and received a range of quotes from ₹2,500 to ₹8,000. Here&apos;s why:</p>
                  <p><strong className="text-white underline decoration-red-500">Below ₹4,500:</strong> Almost always unlicensed operators. Margin comes from avoiding disposal fees — waste goes to roadside ditches or wetlands. Illegal and environmentally damaging.</p>
                  <p><strong className="text-white underline decoration-brand-amber">At or around ₹4,500:</strong> Licensed, compliant operators charging the correct rate. This is where Chinnadan sits.</p>
                </div>
              </div>

              {/* Pricing FAQ */}
              <div className="space-y-8">
                <h2 className="text-3xl font-black text-brand-primary">Pricing FAQ</h2>
                <div className="space-y-4">
                  {[
                    { q: "Will there be hidden charges on arrival?", a: "No. The ₹4,500 per load rate includes everything listed. If the tank unexpectedly needs a second load, we confirm with you before starting." },
                    { q: "Do you provide GST invoices?", a: "Yes. Every job gets a GST-compliant invoice showing our KMC license number." },
                    { q: "How can I pay?", a: "Cash, UPI (GPay, PhonePe), bank transfer, or card. Invoice provided for all." }
                  ].map((faq, i) => (
                    <details key={i} className="group border border-gray-100 rounded-xl bg-gray-50/50">
                      <summary className="list-none p-6 flex items-center justify-between cursor-pointer font-bold text-brand-primary hover:bg-gray-50 transition-colors">
                        {faq.q}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-open:rotate-180 transition-transform text-brand-amber"><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </summary>
                      <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-8 sticky top-32">
              <PriceCallout />
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <h4 className="text-xl font-black text-brand-primary mb-6">Get a Specific Quote</h4>
                <QuickQuoteForm location="pricing_page" />
              </div>
              <LicenseCallout />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-primary text-white text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-black italic">Ready to settle your bill?</h2>
            <p className="text-lg opacity-80 leading-relaxed font-medium">One call settles everything: rate confirmation, time slot, arrival window. Same-day service available.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={BRAND.phoneTel} className="primary-button text-lg py-5 px-10">Call {BRAND.phone}</a>
              <a href={BRAND.whatsapp} className="whatsapp-button text-lg py-5 px-10">WhatsApp</a>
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
                "@type": "WebPage",
                "@id": `${BRAND.domain}/pricing#webpage`,
                "url": `${BRAND.domain}/pricing`,
                "name": "Septic Tank Cleaning Cost Kerala | ₹4,500/Load KMC-Approved",
                "description": "Kochi septic tank cleaning cost: ₹4,500/load max at KMC-approved rate.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN"
              },
              {
                "@type": "Service",
                "name": "Septic Tank Cleaning",
                "offers": {
                  "@type": "Offer",
                  "priceCurrency": "INR",
                  "price": "4500",
                  "description": "Corporation-approved maximum rate per load for residential"
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
