import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { trustFeatures } from "@/lib/data";

export function WhyTrustUs() {
  return (
    <section id="why-trust-us" className="scroll-mt-28 bg-cream py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            {/* Left */}
            <div>
              <h2 className="mb-3 text-[clamp(36px,4vw,52px)] font-bold text-dark">
                <AnimatedText text="Why Dallas homeowners trust us" />
              </h2>
              <p className="mb-10 text-body">
                A roofing partner that shows up, communicates clearly, and
                stands behind every job.
              </p>

              <div className="space-y-7">
                {trustFeatures.map(({ icon: Icon, title, description }, i) => (
                  <Reveal key={title} delay={i * 0.08}>
                    <div className="flex items-start gap-4">
                      <Icon
                        className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow"
                        aria-hidden="true"
                      />
                      <div>
                        <strong className="text-base font-semibold text-dark">
                          {title}
                        </strong>
                        <p className="mt-0.5 text-sm text-body">{description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="relative h-[580px] overflow-hidden rounded-[14px]">
              <Image
                src="/roofing.png"
                alt="Top Craft Roofing crew installing a new roof"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-dark">
                🏠 Certified Roofer · Top Craft Roofing
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
