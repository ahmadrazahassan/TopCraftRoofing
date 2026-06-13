import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { MarqueeRow } from "@/components/ui/MarqueeRow";
import { testimonials } from "@/lib/data";

const rowTwo = [...testimonials].reverse();

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-28 bg-cream py-28">
      <div className="mx-auto mb-12 max-w-[1280px] px-6">
        <div className="text-center">
          <h2 className="text-[clamp(40px,5vw,64px)] font-bold text-dark">
            <AnimatedText text="What our clients say" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-3 text-body">
              Real reviews from Dallas–Fort Worth homeowners we&apos;ve helped.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="space-y-5">
        <MarqueeRow reviews={testimonials} direction="left" />
        <MarqueeRow reviews={rowTwo} direction="right" />
      </div>
    </section>
  );
}
