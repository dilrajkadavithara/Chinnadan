import { SERVICE_AREAS } from "@/lib/areas-data";
import { AREA_CONTENT } from "@/lib/areas-content";
import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import LicenseBadge from "@/components/LicenseBadge";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return SERVICE_AREAS.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = AREA_CONTENT[slug];
  if (!content) return {};

  return {
    title: { absolute: content.metaTitle },
    description: content.metaDesc,
    alternates: {
      canonical: `/service-areas/${slug}`,
    },
    openGraph: {
      url: `/service-areas/${slug}`,
    },
  };
}

export default async function ServiceAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = AREA_CONTENT[slug];
  const area = SERVICE_AREAS.find(a => a.slug === slug);

  if (!content || !area) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[
            { name: "Service Areas", href: "/service-areas" },
            { name: area.name, href: `/service-areas/${slug}` }
          ]} />
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-2/3 space-y-6">
              <LicenseBadge className="mb-2" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary tracking-tighter leading-tight">
                {content.title}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed font-medium">
                {content.intro}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href={BRAND.phoneTel} className="primary-button px-8 py-4">
                  Call {BRAND.phone}
                </a>
                <a href={BRAND.whatsapp} className="whatsapp-button px-8 py-4">
                  Quick WhatsApp Quote
                </a>
              </div>
            </div>
            <div className="lg:w-1/3 w-full">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <Image
                  src="/assets/chinnadan-team-septic-cleaning-kochi.jpg"
                  alt={`Chinnadan Septic Services tanker performing licensed septic tank cleaning in ${area.name}, Ernakulam — Kochi Corporation approved operator`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-16">
              {/* Local Services */}
              <div className="space-y-8">
                <h2 className="text-3xl font-black text-brand-primary">Services we provide in {area.name}</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.services.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 font-bold text-sm text-gray-700">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-brand-amber shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Local Context */}
              <div className="space-y-8">
                <h3 className="text-2xl font-black text-brand-primary italic">Properties we serve in {area.name}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  {content.properties}
                </p>
                
                <h3 className="text-2xl font-black text-brand-primary italic pt-8 border-t border-gray-100">Response time for {area.name}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {content.responseTime}
                </p>
              </div>

              {/* Local FAQ */}
              <div className="space-y-8 pt-16 border-t border-gray-100">
                <h3 className="text-3xl font-black text-brand-primary">Area Specific FAQ</h3>
                <div className="space-y-4">
                  {content.faqs.map((faq: any, i: number) => (
                    <details key={i} className="group border border-gray-100 rounded-xl bg-gray-50/50">
                      <summary className="list-none p-6 flex items-center justify-between cursor-pointer font-bold text-brand-primary hover:bg-gray-50 transition-colors">
                        {faq.q}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-open:rotate-180 transition-transform text-brand-amber text-brand-amber"><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </summary>
                      <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                <div className="bg-brand-gray-dark p-8 rounded-2xl text-white shadow-2xl">
                  <h4 className="text-xl font-black mb-2 text-brand-amber tracking-tight">Need service in {area.name}?</h4>
                  <p className="text-sm text-gray-400 mb-8 font-medium italic">We respond within 30-45 minutes.</p>
                  <QuickQuoteForm location={`area_page_${slug}`} />
                </div>
                
                <div className="p-8 rounded-2xl border-2 border-brand-primary/10 bg-brand-primary/5">
                  <h4 className="text-sm font-black uppercase tracking-widest text-brand-primary mb-4 opacity-60">Verified Operator</h4>
                  <p className="text-sm font-bold text-brand-primary leading-relaxed">
                    We are legally licensed by {BRAND.license.authority} to operate in {area.name}. Every job is documented and disposed of at approved corporate sites.
                  </p>
                  <p className="text-xs font-black mt-4 text-brand-gray-dark">License: {BRAND.license.number}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD Area Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${BRAND.domain}/service-areas/${slug}#webpage`,
                "url": `${BRAND.domain}/service-areas/${slug}`,
                "name": content.metaTitle,
                "description": content.metaDesc,
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "inLanguage": "en-IN",
                "breadcrumb": { "@id": `${BRAND.domain}/service-areas/${slug}#breadcrumb` }
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${BRAND.domain}/service-areas/${slug}#breadcrumb`,
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND.domain },
                  { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": `${BRAND.domain}/service-areas` },
                  { "@type": "ListItem", "position": 3, "name": area.name, "item": `${BRAND.domain}/service-areas/${slug}` }
                ]
              },
              {
                "@type": "Service",
                "@id": `${BRAND.domain}/service-areas/${slug}#service`,
                "name": `Septic tank cleaning in ${area.name}`,
                "serviceType": "Septic tank cleaning",
                "description": `Kochi Corporation-licensed septic tank cleaning, soak pit cleaning, and sewage services in ${area.name}, Ernakulam. KMC License ${BRAND.license.number}. 24-hour emergency response.`,
                "provider": { "@id": `${BRAND.domain}/#business` },
                "areaServed": { "@type": "City", "name": area.name, "containedInPlace": "Ernakulam, Kerala, India" }
              }
            ]
          })
        }}
      />
    </div>
  );
}
