"use client";

import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import type { Testimonial } from "@/lib/types";

interface MarqueeRowProps {
  reviews: Testimonial[];
  direction: "left" | "right";
  speed?: number;
}

function Stars() {
  return (
    <div
      className="flex text-sm text-yellow"
      aria-label="Rated 5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ review }: { review: Testimonial }) {
  return (
    <article className="w-[300px] min-w-[300px] rounded-[14px] bg-card p-6 sm:w-[360px] sm:min-w-[360px]">
      <p className="mb-5 text-base leading-relaxed text-dark">
        “{review.quote}”
      </p>
      <div className="mb-4 border-t border-border" />
      <div className="mb-4 flex gap-4 text-xs text-body">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
          {review.city}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
          {review.date}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-border ring-2 ring-white">
            <Image
              src={review.avatar}
              alt={review.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <div>
            <p className="text-sm font-semibold text-dark">{review.name}</p>
            <p className="text-xs text-body">{review.role}</p>
          </div>
        </div>
        <Stars />
      </div>
    </article>
  );
}

/** Horizontally auto-scrolling, seamlessly looping row of testimonial cards. */
export function MarqueeRow({ reviews, direction, speed = 40 }: MarqueeRowProps) {
  const doubled = [...reviews, ...reviews];

  return (
    <div className="marquee-group overflow-hidden">
      <div
        className={`flex w-max gap-5 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{ ["--marquee-duration" as string]: `${speed}s` }}
      >
        {doubled.map((review, i) => (
          <TestimonialCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}
