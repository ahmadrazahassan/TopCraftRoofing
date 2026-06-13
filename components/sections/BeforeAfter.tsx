import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function BeforeAfter() {
  return (
    <section id="before-after" className="scroll-mt-28 bg-cream py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-12 text-center">
          <h2 className="text-[clamp(40px,5vw,64px)] font-bold text-dark">
            <AnimatedText text="Before & After" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-3 text-body">
              Drag the slider to see the transformation on real Dallas roofing
              projects.
            </p>
          </Reveal>
        </div>

        <div className="space-y-8">
          <Reveal delay={0.1}>
            <BeforeAfterSlider
              beforeSrc="/broken.png"
              afterSrc="/image-2.png"
              beforeAlt="Roof stripped to bare decking and underlayment before re-roofing"
              afterAlt="The same roof finished with new shingles after re-roofing"
            />
          </Reveal>
          <Reveal delay={0.2}>
            <BeforeAfterSlider
              beforeSrc="/roofing-after-2.png"
              afterSrc="/roofing-before-2.png"
              beforeAlt="Roof with torn and missing shingles before repair"
              afterAlt="The same roof fully re-shingled and weatherproof after repair"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
