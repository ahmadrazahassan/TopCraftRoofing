import Image from "next/image";
import { Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { Reveal } from "@/components/ui/Reveal";
import { PHONE_HREF } from "@/lib/data";

const HERO_VIDEO_SRC =
  "https://res.cloudinary.com/dzrlnchjt/video/upload/v1781357677/223_jcf2hw.mp4";

const avatars = [
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
    alt: "Satisfied Top Craft Roofing customer",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
    alt: "Satisfied Top Craft Roofing customer",
  },
  {
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
    alt: "Satisfied Top Craft Roofing customer",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
    alt: "Satisfied Top Craft Roofing customer",
  },
];

export function Hero() {
  return (
    <section id="hero" className="bg-cream pt-16 pb-0">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Rating pill */}
        <div className="mb-8 flex justify-end">
          <span className="rounded-full border border-border bg-white px-4 py-1.5 text-sm text-dark">
            ⭐ 5.0/5 from 52 Google reviews
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[30%_65%]">
          {/* Left column */}
          <div className="order-2 flex flex-col justify-end lg:order-1 lg:pb-16">
            <p className="text-[64px] leading-none font-extrabold text-dark sm:text-[72px]">
              250+
            </p>

            <div className="mt-4 flex items-center">
              {avatars.map((avatar, i) => (
                <span
                  key={avatar.src}
                  className={`relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-white ${
                    i > 0 ? "-ml-2" : ""
                  }`}
                >
                  <Image
                    src={avatar.src}
                    alt={avatar.alt}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>

            <p className="mt-3 max-w-[260px] text-sm text-body">
              Over 250 Dallas–Fort Worth homeowners trust Top Craft Roofing to
              protect what matters most.
            </p>

            <div className="mt-6">
              <Button href={PHONE_HREF} icon={Phone}>
                Emergency call now
              </Button>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-body">
              <Clock className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
              Available 24/7 — call us anytime!
            </p>
          </div>

          {/* Right column */}
          <div className="order-1 lg:order-2">
            <h1 className="text-[clamp(46px,9vw,120px)] leading-[1.02] font-extrabold tracking-[-0.02em] text-dark">
              <AnimatedText text={"Reliable roofing\nfor your home"} />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[540px] text-lg text-body">
                Expert roofing across Dallas &amp; DFW — from minor repairs and
                inspections to full replacements.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Full-bleed hero video */}
      <HeroVideo src={HERO_VIDEO_SRC} className="mt-16" />
    </section>
  );
}
