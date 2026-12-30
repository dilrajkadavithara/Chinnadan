import { BLOG_POSTS } from "@/lib/blog-data";
import Breadcrumb from "@/components/Breadcrumb";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kerala Septic Tank Guide | Chinnadan Blog",
  description: "Practical guides on septic tank maintenance in Kerala — emergency response, warning signs, cleaning frequency. Written by a licensed Kochi operator.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    url: "/blog",
  },
};

export default function BlogHubPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ name: "Blog", href: "/blog" }]} />
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary mb-8 tracking-tighter leading-tight">
              Kerala septic tank guide — written by a licensed Kochi operator
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Practical guides covering the questions Kerala homeowners ask most often. Written by the team that does this work every day across Ernakulam — not generic advice, but local experience.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {BLOG_POSTS.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[16/9] bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-gray-400 uppercase p-8 text-center border-2 border-dashed border-gray-300 m-4 rounded-lg">
                    Placeholder for {post.title} image
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary bg-brand-primary/5 px-2 py-1 rounded">Guide</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{post.date}</span>
                  </div>
                  <h2 className="text-2xl font-black mb-4 text-brand-primary leading-tight group-hover:text-brand-secondary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                    {post.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs font-black text-brand-amber uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Read full guide
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div
>
      </section>

      {/* JSON-LD: CollectionPage + ItemList of blog posts + BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${BRAND.domain}/blog#webpage`,
                "url": `${BRAND.domain}/blog`,
                "name": "Kerala Septic Tank Guide | Chinnadan Blog",
                "description": "Practical guides on septic tank maintenance in Kerala — emergency response, warning signs, cleaning frequency.",
                "isPartOf": { "@id": `${BRAND.domain}/#website` },
                "about": { "@id": `${BRAND.domain}/#business` },
                "inLanguage": "en-IN",
                "breadcrumb": { "@id": `${BRAND.domain}/blog#breadcrumb` }
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${BRAND.domain}/blog#breadcrumb`,
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND.domain },
                  { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BRAND.domain}/blog` }
                ]
              },
              {
                "@type": "ItemList",
                "@id": `${BRAND.domain}/blog#items`,
                "itemListElement": BLOG_POSTS.map((post, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "url": `${BRAND.domain}/blog/${post.slug}`,
                  "name": post.title
                }))
              }
            ]
          })
        }}
      />
    </div>
  );
}
