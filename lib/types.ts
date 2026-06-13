import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface TrustFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  city: string;
  date: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  category: string;
  date: string;
  title: string;
  image: string;
  alt: string;
}

export interface AnnouncementItem {
  icon: LucideIcon;
  text: string;
}

export interface FooterLink {
  label: string;
  href: string;
  active?: boolean;
}
