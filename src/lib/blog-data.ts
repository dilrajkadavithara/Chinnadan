export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  contentSection: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "septic-tank-cleaning-cost-kochi-2027",
    title: "Septic Tank Cleaning Cost in Kochi 2027 — Full Price Breakdown",
    description: "What septic tank cleaning actually costs in Kochi for 2027. Residential ₹4,500/load, apartment rates, commercial AMC pricing — straight from a licensed operator.",
    date: "2026-12-28",
    contentSection: "Blog post 4 — pricing deep dive",
  },
  {
    slug: "septic-tank-overflowing-what-to-do",
    title: "Septic Tank Overflowing? Here is Exactly What to Do",
    description: "A step-by-step emergency guide for when your septic tank starts overflowing.",
    date: "2026-04-20",
    contentSection: "Blog post 1",
  },
  {
    slug: "signs-septic-tank-full",
    title: "5 Signs Your Septic Tank is Full and Needs Cleaning",
    description: "Don't wait for an overflow. Learn the early warning signs of a full septic tank.",
    date: "2026-04-15",
    contentSection: "Blog post 2",
  },
  {
    slug: "how-often-clean-septic-tank",
    title: "How Often Should You Clean Your Septic Tank in Kerala?",
    description: "A guide to septic tank maintenance intervals for Kerala homes and apartments.",
    date: "2026-04-10",
    contentSection: "Blog post 3",
  },
];
