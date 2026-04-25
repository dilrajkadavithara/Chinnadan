# Chinnadan Septic Services - Production Website

A high-performance, trust-first marketing website for Chinnadan Septic Services, Kochi.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4.0
- **Language**: TypeScript
- **Forms**: Formspree Integration
- **Analytics**: GA4 + Microsoft Clarity
- **Deployment**: Vercel

## Configuration
All business metadata is centralized in `src/lib/brand.ts`. Update this file to change phone numbers, license numbers, or addresses.

## Deployment Instructions
1. Push this folder to a GitHub repository.
2. Connect the repository to Vercel.
3. Configure the following Environment Variables in Vercel:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`: Your Formspree hash (e.g., `https://formspree.io/f/mqkvn...`)
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`: Google Analytics 4 ID (e.g., `G-XXXXXXXXXX`)
   - `NEXT_PUBLIC_CLARITY_PROJECT_ID`: Clarity Project ID
   - `NEXT_PUBLIC_GBP_REVIEW_LINK`: Link to Google Business Profile review page

## Performance & SEO
- **100/100 Lighthouse Target**: Mobile-first, minimal dependencies, optimized font loading.
- **Dynamic Sitemap**: Automatically generated at `/sitemap.xml`.
- **JSON-LD**: Every page contains comprehensive schema markup for LocalBusiness, Service, FAQ, and Blog.

## Image Assets
Place all site images in `/public/assets/`. Use the following naming convention to match the codebase:
- `services-hero.jpg`
- `kmc_license.jpg` (KMC License Card)
- `kmc_license_full.jpg` (Full paper license)
- `areas/[slug].jpg`
- `blog/[slug].jpg`

---
Built by Antigravity AI for Chinnadan Septic Services.
