import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Top Craft Roofing — Free Inspections in Dallas, TX",
  description:
    "Get in touch with Top Craft Roofing for a free, same-day roof inspection in Dallas–Fort Worth. Call (469) 796-8979 or send us a message — 24/7 emergency service available.",
  alternates: { canonical: "https://topcraftroofs.com/contact" },
};

const contactDetails = [
  {
    icon: Phone,
    label: "Call us",
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
  },
  {
    icon: Mail,
    label: "Email us",
    value: "contact@topcraftroofs.com",
    href: "mailto:contact@topcraftroofs.com",
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "6060 N Central Expy #230, Dallas, TX 75206",
    href: "https://maps.google.com/?q=6060+N+Central+Expy+%23230,+Dallas,+TX+75206",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat: 7AM–6PM · 24/7 Emergency",
  },
];

const MAP_SRC =
  "https://maps.google.com/maps?q=6060%20N%20Central%20Expy%20%23230%2C%20Dallas%2C%20TX%2075206&t=&z=14&ie=UTF8&iwloc=&output=embed";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact us"
        title={"Let's get your\nroof sorted."}
        subtitle="Tell us what's going on up there and we'll take it from here. Free same-day inspections, honest quotes, and a crew that actually shows up."
      />

      <section className="bg-cream pb-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Form */}
            <Reveal>
              <ContactForm />
            </Reveal>

            {/* Info column */}
            <div className="flex flex-col gap-6">
              <Reveal delay={0.1}>
                <div className="rounded-[14px] border border-border bg-card p-6 sm:p-8">
                  <h2 className="text-xl font-semibold text-dark">
                    Get in touch
                  </h2>
                  <ul className="mt-6 space-y-5">
                    {contactDetails.map(({ icon: Icon, label, value, href }) => (
                      <li key={label} className="flex items-start gap-4">
                        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-yellow/15">
                          <Icon
                            className="h-5 w-5 text-yellow"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <p className="text-xs font-semibold tracking-widest text-body uppercase">
                            {label}
                          </p>
                          {href ? (
                            <a
                              href={href}
                              className="text-sm font-medium text-dark transition-colors hover:text-yellow"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-dark">
                              {value}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Emergency callout */}
              <Reveal delay={0.2}>
                <div className="rounded-[14px] bg-dark p-6 sm:p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-yellow">
                    <Zap className="h-5 w-5 text-dark" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    Roofing emergency?
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    Active leak or storm damage? Don&apos;t wait for the form —
                    call our 24/7 line and we&apos;ll dispatch a crew fast.
                  </p>
                  <a
                    href={PHONE_HREF}
                    className="mt-5 inline-flex items-center gap-2 text-lg font-bold text-yellow transition-colors hover:text-yellow-hover"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Map */}
          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-[14px] border border-border">
              <iframe
                title="Top Craft Roofing office location on Google Maps"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0 grayscale"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
