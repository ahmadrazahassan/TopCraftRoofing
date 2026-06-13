import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="scroll-mt-28 bg-cream py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header row */}
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-bold text-dark">
                <AnimatedText text={"Roofing services\nwe offer"} />
              </h2>
              <p className="mt-3 text-body">
                Everything you need — from small repairs to full replacements.
              </p>
            </div>
            <Button href="/contact" icon={ChevronRight}>
              View all services
            </Button>
          </div>
        </Reveal>

        {/* Cards grid — uniform layout, Book now revealed on hover */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
