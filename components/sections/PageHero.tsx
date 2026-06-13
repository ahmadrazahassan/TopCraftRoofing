import type { ReactNode } from "react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

/** Shared hero band for interior pages (About, Contact). */
export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="bg-cream pt-20 pb-16">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
            {eyebrow}
          </span>
        </Reveal>

        <h1 className="mt-6 max-w-[15ch] text-[clamp(48px,7vw,88px)] leading-[1.02] font-extrabold tracking-[-0.02em] text-dark">
          <AnimatedText text={title} />
        </h1>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-[560px] text-lg text-body">{subtitle}</p>
        </Reveal>

        {children ? (
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-4">{children}</div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
