import { BLOG_POSTS } from "@/lib/blog-data";
import { BLOG_CONTENT } from "@/lib/blog-content";
import { BRAND } from "@/lib/brand";
import Breadcrumb from "@/components/Breadcrumb";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = BLOG_CONTENT[slug];
  if (!content) return {};

  return {
    title: { absolute: content.metaTitle },
    description: content.metaDesc,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      url: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = BLOG_CONTENT[slug];
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!content || !post) {
    notFound();
  }

  return (
    <article className="flex flex-col">
      {/* Header */}
      <section className="bg-brand-gray-light pt-12 pb-20 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${slug}` }
          ]} />
          
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">Kerala Septic Guide</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{post.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-primary tracking-tighter leading-tight">
              {content.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Article Body */}
            <div className="lg:w-2/3">
              <div 
                className="prose prose-slate prose-lg max-w-none prose-headings:text-brand-primary prose-headings:font-black prose-strong:text-brand-primary prose-a:text-brand-secondary hover:prose-a:text-brand-primary"
                dangerouslySetInnerHTML={{ __html: content.content }} 
              />
              
              <div className="mt-20 pt-12 border-t border-gray-100 space-y-8">
                <h3 className="text-2xl font-black text-brand-primary italic">Still have questions?</h3>
                <p className="text-gray-500 font-medium">
                  If this guide didn&apos;t answer your specific situation, just call us. We&apos;ve seen every type of tank issue common to Kerala and can give you an answer over the phone.
                </p>
                <div className="flex flex-wrap gap-4">
                   <a href={BRAND.phoneTel} className="primary-button py-4 px-10">Call {BRAND.phone}</a>
                   <a href={BRAND.whatsapp} className="whatsapp-button py-4 px-10">WhatsApp us</a>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-8">
              <div className="sticky top-32 space-y-8">
                <div className="bg-brand-gray-dark p-8 rounded-2xl text-white shadow-2xl">
                  <h4 className="text-xl font-black mb-6 text-brand-amber tracking-tight italic">Quick Quote</h4>
                  <p className="text-sm text-gray-400 mb-8 font-medium">Need immediate service? Use the form below and we&apos;ll call you back.</p>
                  <QuickQuoteForm location={`blog_page_${slug}`} />
                </div>

                <div className="p-8 rounded-2xl border border-gray-100 bg-gray-50">
                   <h4 className="text-xs font-black uppercase tracking-widest text-brand-primary mb-6 opacity-40">More Guides</h4>
                   <div className="space-y-6">
                     {BLOG_POSTS.filter(p => p.slug !== slug).map(p => (
                       <Link key={p.slug} href={`/blog/${p.slug}`} className="group block space-y-2">
                         <h5 className="font-bold text-brand-primary text-sm leading-tight group-hover:text-brand-secondary transition-colors underline decoration-brand-amber/30 group-hover:decoration-brand-secondary underline-offset-4">{p.title}</h5>
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{p.date}</p>
                       </Link>
                     ))}
                   </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${BRAND.domain}/blog/${slug}#article`,
                "headline": content.title,
                "description": content.metaDesc,
                "datePublished": post.date,
                "dateModified": post.date,
                "image": `${BRAND.domain}/assets/chinnadan-team-septic-cleaning-kochi.jpg`,
                "author": { "@type": "Organization", "name": "Chinnadan Septic Services", "url": BRAND.domain },
                "publisher": { "@id": `${BRAND.domain}/#organization` },
                "mainEntityOfPage": { "@type": "WebPage", "@id": `${BRAND.domain}/blog/${slug}#webpage` }
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${BRAND.domain}/blog/${slug}#breadcrumb`,
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND.domain },
                  { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BRAND.domain}/blog` },
                  { "@type": "ListItem", "position": 3, "name": content.title, "item": `${BRAND.domain}/blog/${slug}` }
                ]
              }
            ]
          })
        }}
      />
    </article>
  );
}
