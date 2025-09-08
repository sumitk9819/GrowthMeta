import type { LucideIcon } from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  tags?: string[];
  status: 'draft' | 'published';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string; // Markdown content
  author: string;
  publishDate: string; // ISO 8601 format
  status: 'draft' | 'published';
  imageUrl: string;
  imageAlt: string;
  seoTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  schemaMarkup?: string; // JSON-LD
}

export interface Testimonial {
    name: string;
    title:string;
    quote: string;
    avatarUrl: string;
}

export interface ClientLogo {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface TeamMember {
    name: string;
    role: string;
    avatarUrl: string;
    bio: string;
}

export interface ProcessStep {
    step: number;
    title: string;
    description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}