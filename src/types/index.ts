import type { StaticImageData } from "next/image";

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  headline: {
    line1: string;
    line2Prefix: string;
    line2Highlight: string;
    line3: string;
  };
  summary: string;
  email: string;
  location: string;
  avatar: string | StaticImageData;
  availableLabel: string;
  stats: Stat[];
  aboutHeadline: string;
  aboutParagraphs: AboutParagraph[];
  skillTags: string[];
  highlights: Highlight[];
  openToWorkRoles: string[];
  contactHeading: string;
  contactDescription: string;
  socialLinks: SocialLink[];
}

export interface AboutParagraph {
  text: string;
  boldParts?: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Highlight {
  icon: string;
  title: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  meta: string;
  position: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface FeaturedContent {
  title: string;
  description: string;
  videoUrl?: string;
  posterUrl?: string;
  ctaUrl: string;
  ctaLabel: string;
}

export interface WritingPost {
  platform: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
  stats: string[];
  url: string;
  linkLabel: string;
}

export interface NavLink {
  label: string;
  href: string;
  cta?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  meta: string;
  description?: string;
}

export interface Award {
  id: string;
  title: string;
  date: string;
  organization: string;
  description?: string;
}
