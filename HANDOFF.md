# Chinnadan Septic Services - Project Handoff

## Design Decisions

- **Color Palette**: 
  - **Navy** (`#004a99`): Primary brand color for trust and authority.
  - **Teal** (`#007a8a`): Secondary color for professional sanitation imagery.
  - **Amber** (`#f59e0b`): Primary conversion/CTA color (buttons, highlights).
  - **WhatsApp** (`#25D366`): Standard brand color for messaging.
  - **Gray-Light** (`#f8fafc`): Subtle backgrounds.
  - **Gray-Dark** (`#1e293b`): High-contrast text and footers.

- **Typography**:
  - **Inter**: Modern, high-legibility sans-serif for body copy.
  - **Outfit**: Geometric, bold font for headings to project confidence.

- **Layout Patterns**:
  - **Sticky Header**: Glassmorphism effect (`backdrop-blur`) to keep navigation available without feeling heavy.
  - **Mobile Call Bar**: Fixed bottom bar on mobile for instantaneous contact — standard for service-based local businesses.
  - **Trust Strips**: Frequent use of license badges and corporation-approved price callouts to address market skepticism.

- **Technical Choices**:
  - **Next.js 15 (App Router)**: Note: The user requested Next.js 15, but Vercel/NPM may resolve to the latest stable. I have used standard App Router patterns compatible with Next.js 15/16.
  - **Tailwind CSS 4.0**: Using the latest `@theme` syntax for centralized design tokens.
  - **Native Analytics**: Using `next/script` with a production-only gate for GA4 and Clarity to avoid tracking noise in dev and optimize LCP.

## Deployment Checklist
- Set all keys in `.env.example` in Vercel.
- Ensure the KMC license PDF is available at `/public/assets/kmc_license.pdf`.
- Replace placeholder images in `public/assets/` as photography becomes available.

## Fixes Applied (Audit 1)
- [x] Corrected `BRAND.address.postalCode` runtime bug.
- [x] Replaced GTM with native GA4 gtag.js.
- [x] Gated analytics scripts to production environment.
- [x] Added skip-to-main-content link for accessibility.
- [x] Expanded Home page JSON-LD to full `@graph` with all 6 FAQs.
- [x] Rendered all 6 FAQs on the Home page.
- [x] Integrated real Google Maps embed on Contact page.
- [x] Cleaned up unused SVGs.
- [x] Added Formspree configuration warning in development.
- [x] Created `HANDOFF.md` and `.env.example`.
