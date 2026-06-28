import type { FeaturedContent, WritingPost } from "@/types";

export const featuredContent: FeaturedContent = {
  title: "Featured Content",
  description:
    "Technical demos and walkthroughs showcasing full-stack and blockchain development in action.",
  ctaUrl: "#",
  ctaLabel: "See All Content →",
};

export const writingPost: WritingPost = {
  platform: "DEV.to",
  date: "Mar 2024",
  title: "Building Gas-Efficient Smart Contracts: A Practical Guide",
  description:
    "A step-by-step tutorial on optimizing Solidity smart contracts for gas efficiency, covering storage patterns, batch processing, and proxy patterns. The post gained significant traction in the Web3 dev community.",
  tags: ["Solidity", "Ethereum", "DeFi", "Smart Contracts", "Tutorial"],
  stats: ["50+ Comments", "Written without AI", "Top Post"],
  url: "https://dev.to",
  linkLabel: "Read on DEV.to →",
};
