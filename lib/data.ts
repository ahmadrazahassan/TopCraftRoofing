import {
  Shield,
  Phone,
  CheckCircle,
  Star,
  MapPin,
  Clock,
  DollarSign,
  BadgeCheck,
} from "lucide-react";
import type {
  NavLink,
  ServiceItem,
  TrustFeature,
  StatItem,
  Testimonial,
  FaqItem,
  BlogPost,
  AnnouncementItem,
} from "./types";

export const PHONE_DISPLAY = "(469) 796-8979";
export const PHONE_HREF = "tel:+14697968979";

export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#before-after" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/contact" },
];

export const announcementItems: AnnouncementItem[] = [
  { icon: Shield, text: "10+ years expertise" },
  { icon: Phone, text: `24/7 emergency: ${PHONE_DISPLAY}` },
  { icon: CheckCircle, text: "Workmanship guarantee" },
  { icon: Star, text: "Licensed & insured · 5.0★ Google" },
];

export const services: ServiceItem[] = [
  {
    title: "Emergency repairs",
    description:
      "Same-day callouts to stop leaks, secure tiles, and prevent damage.",
    image: "/91.png",
    alt: "Roofer fastening shingles during an urgent repair",
  },
  {
    title: "Roof repairs",
    description:
      "Fix cracked tiles and storm damage quickly to keep roofs fully watertight.",
    image: "/97.png",
    alt: "Roofer laying new tiles from a scaffold",
  },
  {
    title: "New roofs",
    description:
      "Install high-quality tile, slate, or pitched roofs built to last decades.",
    image: "/replacment.png",
    alt: "Modern home with a new dark tile roof",
  },
  {
    title: "Flat roofs",
    description:
      "EPDM, GRP, and felt roofing systems for garages, extensions, and outbuildings.",
    image: "/95.png",
    alt: "Roofer installing a low-slope metal roof system",
  },
  {
    title: "Gutters & Fascias",
    description:
      "Repair and replace gutters to protect walls, manage rainwater, and prevent damage.",
    image: "/90.png",
    alt: "Roof eaves, fascia boards and guttering detail",
  },
  {
    title: "Insurance help",
    description:
      "We guide you through roof insurance claims, making the process simple and stress-free.",
    image: "/100.png",
    alt: "Aerial view of a family home with a new roof",
  },
];

export const trustFeatures: TrustFeature[] = [
  {
    icon: MapPin,
    title: "Local & reliable",
    description:
      "We're part of the DFW community & understand the unique challenges Texas roofs face — heat, hail and storms.",
  },
  {
    icon: Shield,
    title: "Licensed & insured",
    description:
      "Fully licensed and insured for your complete peace of mind.",
  },
  {
    icon: Clock,
    title: "24/7 emergency support",
    description:
      "When leaks or storm damage strike, we're just a call away — day or night.",
  },
  {
    icon: DollarSign,
    title: "Transparent pricing",
    description:
      "Honest, upfront quotes with no hidden costs or last-minute surprises.",
  },
  {
    icon: BadgeCheck,
    title: "Guaranteed workmanship",
    description:
      "Every job comes with a warranty, ensuring lasting protection for your home.",
  },
];

export const stats: StatItem[] = [
  { value: "250+", label: "Completed projects" },
  { value: "52", label: "Five-star reviews" },
  { value: "5.0", label: "Google rating" },
  { value: "24/7", label: "Emergency availability" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Great job done by Top Craft Roofing. They work very professionally — I am fully satisfied and highly recommend them.",
    name: "Luis Miguel Perozo",
    role: "Homeowner",
    city: "Dallas",
    date: "May 2026",
    avatar:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote:
      "They did a really good job repairing my roof after a branch fell on it. Friendly and efficient — finished faster than I expected.",
    name: "Valeria Ramirez",
    role: "Homeowner",
    city: "Dallas",
    date: "April 2026",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote:
      "Got a roof inspection done — very knowledgeable guys. Showed up same day and I had the full photo report that evening. Honest about my roof having no damage.",
    name: "Behrokh Taghdiri",
    role: "Homeowner",
    city: "Dallas",
    date: "April 2026",
    avatar:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote:
      "Awesome service, quality work, all around great people! Highly recommend.",
    name: "James Carter",
    role: "Homeowner",
    city: "Dallas",
    date: "March 2026",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote: "The quality of work and attention to detail were outstanding.",
    name: "Sarah Mitchell",
    role: "Homeowner",
    city: "Plano",
    date: "March 2026",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote: "Very experienced people, excellent work and customer service.",
    name: "David Nguyen",
    role: "Homeowner",
    city: "Fort Worth",
    date: "February 2026",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "How do I know if my roof needs repair or replacement?",
    answer:
      "If your roof is under 15 years old with localized damage — cracked shingles, minor leaks, or hail dents — a repair is usually sufficient. If it's over 20 years old, has widespread damage, or you're seeing sagging or daylight through rafters, replacement is the smarter long-term investment. Our free inspection will give you an honest recommendation either way.",
  },
  {
    question: "How long does a roof replacement take?",
    answer:
      "Most residential roof replacements in Dallas take 1–2 days depending on size and complexity. Commercial projects may take 3–5 days. We work efficiently to minimize disruption, and we never leave a job mid-project.",
  },
  {
    question: "Do you provide free inspections and estimates?",
    answer:
      "Yes — all inspections and estimates are completely free. We show up same day, photograph your entire roof, and deliver a detailed report the same evening. There's no pressure to proceed after the inspection.",
  },
  {
    question: "Are your roofers licensed and insured?",
    answer:
      "Absolutely. Top Craft Roofing is fully licensed in Texas and carries comprehensive liability insurance and workers' compensation coverage. We never use unlicensed subcontractors.",
  },
  {
    question: "Do you offer emergency roofing services?",
    answer:
      "Yes — we're available 24/7 for emergencies. Storm damage, sudden leaks, and fallen branches can't wait. Call (469) 796-8979 any time and we'll dispatch a crew as fast as possible.",
  },
  {
    question: "What types of roofs do you work on?",
    answer:
      "We work on shingle, metal, tile, slate, TPO, PVC, EPDM, and flat roofs — for both residential homes and commercial buildings across the Dallas–Fort Worth area.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    category: "Roof Repairs",
    date: "March 12, 2026",
    title: "5 signs your roof needs repair before the next storm",
    image:
      "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=800&q=80",
    alt: "Close-up of damaged shingles needing repair",
  },
  {
    category: "Seasonal Tips",
    date: "February 3, 2026",
    title: "Preparing your Texas roof for storm season",
    image:
      "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=800&q=80",
    alt: "Dark storm clouds gathering over a residential neighborhood",
  },
  {
    category: "Roofing Materials",
    date: "January 18, 2026",
    title: "Tile vs shingle: which is best for Dallas homes?",
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80",
    alt: "Detail of terracotta tile roofing",
  },
];
