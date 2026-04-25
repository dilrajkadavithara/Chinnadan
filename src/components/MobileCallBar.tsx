"use client";

import { BRAND } from "@/lib/brand";

export default function MobileCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 flex items-stretch h-[calc(56px+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {/* Call Button */}
      <a
        href={BRAND.phoneTel}
        className="flex-1 bg-brand-primary text-white flex items-center justify-center gap-2 font-bold active:opacity-90"
        onClick={() => (window as any).gtag?.('event', 'click_phone', { source_page: 'mobile_sticky_bar' })}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Call now
      </a>

      {/* WhatsApp Button */}
      <a
        href={BRAND.whatsapp}
        className="flex-1 bg-[#25D366] text-white flex items-center justify-center gap-2 font-bold active:opacity-90 border-l border-white/10"
        onClick={() => (window as any).gtag?.('event', 'click_whatsapp', { source_page: 'mobile_sticky_bar' })}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
