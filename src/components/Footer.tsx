import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { SERVICE_AREAS } from "@/lib/areas-data";

export default function Footer() {
  return (
    <footer className="bg-brand-gray-dark text-white pt-16 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-black tracking-tighter mb-2">{BRAND.name.toUpperCase()}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Licensed Septage Service — Ernakulam<br />
                {BRAND.hours}
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-3 text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-amber shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <a href={BRAND.phoneTel} className="hover:text-brand-amber transition-colors font-bold">{BRAND.phone}</a>
              </p>
              <p className="flex items-start gap-3 text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-amber shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href={`mailto:${BRAND.email}`} className="hover:text-brand-amber transition-colors">{BRAND.email}</a>
              </p>
              <p className="flex items-start gap-3 text-gray-300 leading-tight">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-amber shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>{BRAND.address.street}, {BRAND.address.locality}<br />{BRAND.address.region} {BRAND.address.postalCode}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-amber">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.anchor}`} className="hover:text-white transition-colors hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Areas */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-amber">Service Areas</h4>
            <ul className="grid grid-cols-1 gap-3 text-sm text-gray-400">
              {SERVICE_AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="hover:text-white transition-colors hover:underline">
                    {a.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="text-brand-secondary font-bold hover:underline italic">
                  View all locations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-amber">Information</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors hover:underline">About Us</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors hover:underline">Pricing</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors hover:underline">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors hover:underline">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors hover:underline">Blog</Link></li>
            </ul>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Follow Us</p>
              <div className="flex gap-4 mt-3">
                {/* Social placeholders per schema sameAs */}
                <span className="p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white cursor-pointer transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </span>
                <span className="p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white cursor-pointer transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">
              Licensed by Kochi Municipal Corporation — License {BRAND.license.number}
            </p>
            <p className="text-[10px] text-gray-600">
              {BRAND.license.bylaw}
            </p>
          </div>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
