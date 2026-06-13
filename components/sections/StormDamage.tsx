import Image from "next/image";
import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { PHONE_HREF } from "@/lib/data";

export function StormDamage() {
  return (
    <section className="bg-cream py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
            {/* Left column */}
            <div className="flex h-full flex-col justify-between">
              <h2 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-bold text-dark">
                <AnimatedText
                  text={"Storm damage?\nDon't worry,\nwe've got you\ncovered."}
                />
              </h2>
              <div className="mt-10">
                <Button href={PHONE_HREF} icon={Wrench}>
                  Fix my roof
                </Button>
              </div>
            </div>

            {/* Middle column */}
            <div>
              <p className="mb-4 text-sm text-body">
                Roof problems are stressful. Texas storms and hail can damage
                your home fast.
              </p>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src="/storm-image-after-herosection.png"
                  alt="Storm-damaged roof covered with a tarp during a lightning storm"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right column */}
            <div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src="/repairing-after-hero-section.png"
                  alt="Roofing crew repairing a storm-damaged roof"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-sm text-body">
                We do things differently: clear pricing, quick service, and a
                company you can trust.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
