import Image from "next/image";
import { BRAND } from "@/lib/brand";

export default function LicenseCallout() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xl overflow-hidden group">
      <div className="relative aspect-[3/2] mb-6 rounded-lg overflow-hidden border border-gray-100">
        <Image
          src="/assets/kmc_license.jpg"
          alt={`Kochi Municipal Corporation License ${BRAND.license.number} issued to Chinnadan Septic Services`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Official License Document</p>
          <p className="text-sm font-black">{BRAND.license.number}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-black text-brand-primary leading-tight">
            Licensed by Kochi Municipal Corporation
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {BRAND.license.bylaw}
          </p>
        </div>
        
        <div className="flex flex-col gap-2 pt-2">
          <a
            href={BRAND.license.verifyUrl}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-between p-3 rounded-lg bg-brand-primary/5 text-brand-primary text-sm font-bold border border-brand-primary/10 hover:bg-brand-primary/10 transition-colors"
          >
            Verify on Corporation site
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
          <a
            href="/assets/kmc_license.pdf"
            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 text-gray-700 text-sm font-bold border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            Download License PDF
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
