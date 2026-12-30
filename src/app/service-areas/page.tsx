import { BRAND } from "@/lib/brand";
import { SERVICE_AREAS } from "@/lib/areas-data";
import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Areas — Licensed Septic Cleaning Across Ernakulam",
  description: "Chinnadan serves Vyttila, Maradu, Thrippunithura, Udayamperoor, Mulanthuruthy, Chottanikkara, Kakkanad. KMC-licensed. 24-hour.",
  alternates: {
    canonical: "/service-areas",
  },
  openGraph: {
    url: "/service-areas",
  },
};

export default function ServiceAreasHubPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "Service Areas", href: "/service-areas" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Service areas — seven localities across Ernakulam
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed font-medium mb-8">
              Chinnadan Septic Services is based in Udayamperoor, Ernakulam, and operates across seven focused localities in Ernakulam district. Tight coverage means faster response, deeper local knowledge, and Kochi Municipal Corporation-licensed disposal at every stop. Our vacuum tanker reaches every area within 45 minutes during non-peak hours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_AREAS.map((a) => (
              <Link 
                key={a.slug} 
                href={`/service-areas/${a.slug}`}
                className="group p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:border-brand-primary transition-all duration-300 flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary opacity-60">Ernakulam</span>
                </div>
                <h2 className="text-2xl font-black mb-4 text-brand-primary">{a.name}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {a.description}
                </p>
                <div className="inline-flex items-center gap-2 text-sm font-black text-brand-secondary group-hover:translate-x-1 transition-transform">
                  View local service details
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-20 p-12 bg-brand-gray-dark rounded-3xl text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-primary opacity-20 skew-x-12 translate-x-20" />
            <div className="relative z-10 max-w-2xl">
              <h3 className="text-3xl font-black mb-6 italic text-brand-amber">Don&apos;t see your area?</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                If your location is near but not on this list — Tripunithura-Puthiya Kavu, Kundanoor outer zone, Kadavanthra, Ernakulam South, Thiruvankulam, or an adjacent panchayat — call <strong className="text-white">{BRAND.phone}</strong>. We may still serve you depending on job size and schedule.
              </p>
              <a href={BRAND.phoneTel} className="primary-button inline-flex py-4 px-10">
                Check Availability Now
              </a>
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
                "@id": `${BRAND.domain}/service-areas#webpage`,
                "url": `${BRAND.domain}/service-areas`,
                "name": "Service Areas — Licensed Septic Cleaning Across Ernakulam | Chinnadan",
                "description": "Chinnadan serves Vyttila, Maradu, Thrippunithura, Udayamperoor, Mulanthuruthy, Chottanikkara, Kakkanad.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN",
                "breadcrumb": { "@id": `${BRAND.domain}/service-areas#breadcrumb` }
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${BRAND.domain}/service-areas#breadcrumb`,
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND.domain },
                  { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": `${BRAND.domain}/service-areas` }
                ]
              },
              {
                "@type": "ItemList",
                "@id": `${BRAND.domain}/service-areas#areas-list`,
                "name": "Septic tank cleaning service areas in Ernakulam",
                "itemListElement": SERVICE_AREAS.map((a, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "item": {
                    "@type": "City",
                    "name": a.name,
                    "containedInPlace": "Ernakulam, Kerala, India",
                    "url": `${BRAND.domain}/service-areas/${a.slug}`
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
