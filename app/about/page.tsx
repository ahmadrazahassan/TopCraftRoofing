import type { Metadata } from "next";
import Image from "next/image";
import {
  Hammer,
  ShieldCheck,
  HeartHandshake,
  Clock,
  Leaf,
  Award,
  Phone,
  Search,
  FileText,
  Wrench,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { PageHero } from "@/components/sections/PageHero";
import { stats, PHONE_HREF } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Top Craft Roofing — Dallas's Trusted Roofing Contractor",
  description:
    "Meet Top Craft Roofing — a local Dallas–Fort Worth roofing company with 10+ years of craftsmanship, transparent pricing, and a workmanship guarantee on every job.",
  alternates: { canonical: "https://topcraftroofs.com/about" },
};

const values = [
  {
    icon: Hammer,
    title: "Craftsmanship first",
    description:
      "Every flashing, nail and shingle is installed the right way — no shortcuts, no callbacks.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    description:
      "Fully licensed in Texas with liability and workers' comp coverage on every crew.",
  },
  {
    icon: HeartHandshake,
    title: "Honest pricing",
    description:
      "Clear, itemized quotes up front. The number we quote is the number you pay.",
  },
  {
    icon: Clock,
    title: "Always available",
    description:
      "Leaks don't keep business hours. Our emergency line is open 24/7, every day.",
  },
  {
    icon: Leaf,
    title: "Quality materials",
    description:
      "We install premium, manufacturer-backed systems engineered for Texas heat and hail.",
  },
  {
    icon: Award,
    title: "Guaranteed work",
    description:
      "Every project is backed by our workmanship warranty for lasting peace of mind.",
  },
];

const process = [
  {
    icon: Search,
    step: "01",
    title: "Free inspection",
    description:
      "We arrive same day, photograph your entire roof, and send a detailed report that evening.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Transparent quote",
    description:
      "A clear, itemized estimate with the full scope of work — no hidden fees or surprises.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Expert installation",
    description:
      "Our licensed crews complete most homes in 1–2 days and leave the site spotless.",
  },
  {
    icon: BadgeCheck,
    step: "04",
    title: "Workmanship guarantee",
    description:
      "We stand behind every job with a warranty and a final walkthrough together.",
  },
];

const team = [
  {
    name: "Marcus Bell",
    role: "Founder & Master Roofer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Diego Herrera",
    role: "Lead Installation Foreman",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Alicia Tran",
    role: "Client Care & Estimates",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Top Craft Roofing"
        title={"Built on trust,\nraised on craft."}
        subtitle="For over a decade, Top Craft Roofing has protected Dallas–Fort Worth homes and businesses with honest workmanship, transparent pricing, and roofs built to outlast Texas weather."
      >
        <Button href="/contact" icon={FileText}>
          Get a free quote
        </Button>
        <Button href={PHONE_HREF} icon={Phone}>
          Call now
        </Button>
      </PageHero>

      {/* Stats strip */}
      <section className="bg-cream pb-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal>
            <div className="grid grid-cols-2 gap-6 rounded-[14px] border border-border bg-card p-8 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[44px] leading-none font-extrabold text-dark">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-body">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-[520px] overflow-hidden rounded-[14px]">
                <Image
                  src="/92.png"
                  alt="Metal roof gables on a modern building against a clear sky"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div>
              <h2 className="text-[clamp(32px,4vw,48px)] font-bold text-dark">
                <AnimatedText text={"A local company,\nnot a faceless franchise."} />
              </h2>
              <Reveal delay={0.15}>
                <div className="mt-6 space-y-4 text-body">
                  <p>
                    Top Craft Roofing started with a simple frustration: too
                    many homeowners were being sold roofs they didn&apos;t need
                    by crews they&apos;d never see again. We set out to do it
                    differently — as neighbors who answer the phone, show up on
                    time, and treat every home like our own.
                  </p>
                  <p>
                    A decade and 250+ completed projects later, that hasn&apos;t
                    changed. We know exactly what Texas heat, hail and storm
                    season do to a roof, and we build every system to stand up
                    to it. No pressure, no jargon — just honest advice and work
                    we&apos;re proud to put our name on.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold text-dark">
              <AnimatedText text="What we stand for" />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-3 text-body">
                The principles behind every roof we touch across Dallas–Fort
                Worth.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-[14px] border border-border bg-card p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-yellow/15">
                    <Icon className="h-5 w-5 text-yellow" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-dark">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold text-dark">
              <AnimatedText text="How we work" />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-3 text-body">
                A straightforward, four-step process — from first call to final
                walkthrough.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(({ icon: Icon, step, title, description }, i) => (
              <Reveal key={step} delay={i * 0.1}>
                <div className="h-full rounded-[14px] bg-card p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-yellow" aria-hidden="true" />
                    <span className="text-3xl font-extrabold text-border">
                      {step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-dark">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold text-dark">
              <AnimatedText text="Meet the crew" />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-3 text-body">
                The people who&apos;ll be on your roof and on the other end of
                the phone.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <article className="overflow-hidden rounded-[14px] bg-card">
                  <div className="relative h-72 w-full">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role} at Top Craft Roofing`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-dark">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-body">{member.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-dark py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <h2 className="max-w-[18ch] text-[clamp(32px,4vw,52px)] font-bold text-white">
                Ready for a roof you can actually trust?
              </h2>
              <div className="flex flex-wrap gap-4">
                <Button href="/contact" icon={FileText}>
                  Schedule free inspection
                </Button>
                <Button href={PHONE_HREF} icon={Phone}>
                  Call (469) 796-8979
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
