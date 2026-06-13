import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PHONE_DISPLAY } from "@/lib/data";
import type { FooterLink } from "@/lib/types";

const quickMenu: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#before-after" },
  { label: "Blog", href: "/#blog" },
];

const morePages: FooterLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Project details", href: "/#before-after" },
  { label: "Blog details", href: "/#blog" },
  { label: "Get a quote", href: "/contact" },
];

const trustedLinks: FooterLink[] = [
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Before & After", href: "/#before-after" },
  { label: "Emergency call", href: "tel:+14697968979" },
  { label: "Why homeowners trust us", href: "/about" },
];

const contactItems = [
  { icon: Phone, text: PHONE_DISPLAY },
  { icon: Mail, text: "contact@topcraftroofs.com" },
  { icon: MapPin, text: "6060 N Central Expy #230, Dallas, TX 75206" },
  { icon: Clock, text: "Mon–Sat: 7AM–6PM · 24/7 Emergency" },
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "X (Twitter)" },
];

function LinkColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="mb-5 text-xs font-semibold tracking-widest text-yellow uppercase">
        {heading}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => {
          const linkClasses = `text-sm font-normal transition-colors hover:text-yellow ${
            link.active ? "text-yellow" : "text-white"
          }`;
          return (
            <li key={link.label}>
              {link.href.startsWith("/") ? (
                <Link href={link.href} className={linkClasses}>
                  {link.label}
                </Link>
              ) : (
                <a href={link.href} className={linkClasses}>
                  {link.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="bg-dark pt-20 pb-10">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <LinkColumn heading="Quick menu" links={quickMenu} />
          <LinkColumn heading="More pages" links={morePages} />
          <LinkColumn heading="Trusted by homeowners" links={trustedLinks} />

          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-widest text-yellow uppercase">
              Contact us
            </h3>
            <ul className="space-y-3">
              {contactItems.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5">
                  <Icon
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-yellow"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-white">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 mb-10 border-t border-white/10" />

        {/* Bottom row */}
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="flex items-center gap-3">
            <Logo size={40} className="flex-shrink-0 text-yellow" />
            <span className="text-[44px] leading-none font-extrabold tracking-tight text-white sm:text-[64px] lg:text-[80px]">
              Top Craft Roofing
            </span>
          </div>

          <div className="lg:text-right">
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-yellow hover:text-yellow"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/30 lg:text-right">
              © 2026 Top Craft Roofing. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
