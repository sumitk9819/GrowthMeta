import type { LucideIcon } from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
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

export interface Testimonial {
    name: string;
    title: string;
    quote: string;
    avatarUrl: string;
}
