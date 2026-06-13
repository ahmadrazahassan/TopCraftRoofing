import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { CountUp } from "@/components/ui/CountUp";

type StatConfig =
  | {
      kind: "count";
      end: number;
      decimals?: number;
      suffix?: string;
      label: string;
    }
  | { kind: "static"; display: string; label: string };

const statItems: StatConfig[] = [
  { kind: "count", end: 250, suffix: "+", label: "Completed projects" },
  { kind: "count", end: 52, label: "Five-star reviews" },
  { kind: "count", end: 5, decimals: 1, label: "Google rating" },
  { kind: "static", display: "24/7", label: "Emergency availability" },
];

const numberClasses =
  "text-[56px] leading-none font-extrabold text-white md:text-[96px]";

export function Stats() {
  return (
    <section className="bg-dark py-24 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[60%_40%]">
            {/* Left */}
            <div>
              <h2 className="mb-12 text-[clamp(32px,4vw,48px)] leading-[1.1] font-bold text-white">
                <AnimatedText
                  text={
                    "With 10+ years serving Dallas–Fort Worth, we combine traditional craftsmanship with modern roofing solutions."
                  }
                  stagger={0.03}
                />
              </h2>

              <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                {statItems.map((stat, i) => (
                  <Reveal key={stat.label} delay={i * 0.1}>
                    <p className={numberClasses}>
                      {stat.kind === "count" ? (
                        <CountUp
                          end={stat.end}
                          decimals={stat.decimals}
                          suffix={stat.suffix}
                          suffixClassName="text-yellow"
                        />
                      ) : (
                        stat.display
                      )}
                    </p>
                    <p className="mt-1 text-base font-medium text-body">
                      {stat.label}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="flex h-full flex-col items-start gap-8">
              <Button href="/about" icon={ArrowRight}>
                More about us
              </Button>
              <div className="relative mt-auto h-64 w-full overflow-hidden rounded-xl md:h-72">
                <Image
                  src="/99.png"
                  alt="Modern homes with new dark tile roofs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
