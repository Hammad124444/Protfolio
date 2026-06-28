import type { NavLink } from "@/types";

export const siteConfig = {
  name: "Hammad Shabir",
  title: "Full-Stack Engineer | Web3 & Blockchain Architect | AWS Serverless Specialist",
  description:
    "Full-Stack Engineer with 6+ years of experience in Web3 ecosystems (Solana & EVM), blockchain development, smart contracts, and AWS serverless architectures.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hammadshabir.dev",
  ogImage: "/og-image.svg",
  creator: "@hammadshabir",
  keywords: [
    "Full Stack Developer",
    "Blockchain Engineer",
    "React",
    "Next.js",
    "Solidity",
    "Web3",
    "Smart Contracts",
    "TypeScript",
  ],
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  // { label: "Collabs", href: "#brands" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "Contact", href: "#contact", cta: true },
];

export const brandNames = [
  "Ethereum",
  "Chainlink",
  "Polygon",
  "Uniswap",
  "OpenSea",
  "Vercel",
  "AWS",
  "Stripe",
];
