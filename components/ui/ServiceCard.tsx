import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ServiceItem } from "@/lib/types";

interface ServiceCardProps {
  service: ServiceItem;
}

/**
 * Uniform service card. The "Book now" CTA sits over the image — hidden until
 * hover/focus on pointer devices (no layout shift), and always visible on touch
 * devices where hover doesn't exist. Uses a named group so it never clashes
 * with the Button's own internal `group` (icon nudge).
 */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-[14px] bg-card">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
        />

        {/* Flat darken veil on hover (solid color + alpha, not a gradient) */}
        <div
          className="absolute inset-0 bg-dark/25 opacity-0 transition-opacity duration-300 md:group-hover/card:opacity-100"
          aria-hidden="true"
        />

        {/* Book now — revealed on hover/focus (desktop), always shown on mobile */}
        <div className="absolute inset-x-4 bottom-4 translate-y-0 opacity-100 transition-all duration-300 md:pointer-events-none md:translate-y-3 md:opacity-0 md:group-hover/card:pointer-events-auto md:group-hover/card:translate-y-0 md:group-hover/card:opacity-100 md:group-focus-within/card:pointer-events-auto md:group-focus-within/card:translate-y-0 md:group-focus-within/card:opacity-100">
          <Button
            href="/contact"
            icon={Phone}
            className="w-full justify-center"
            ariaLabel={`Book now — ${service.title}`}
          >
            Book now
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-xl font-semibold text-dark">{service.title}</h3>
        <p className="text-sm leading-relaxed text-body">
          {service.description}
        </p>
      </div>
    </article>
  );
}
