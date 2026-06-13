"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/** Draggable before/after comparison slider with pointer, touch and keyboard support. */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(pct));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) updateFromClientX(touch.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") setPosition((p) => clamp(p - 2));
    if (e.key === "ArrowRight") setPosition((p) => clamp(p + 2));
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[500px] w-full touch-none overflow-hidden rounded-[14px] select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onTouchMove={handleTouchMove}
    >
      {/* After image (full, behind) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes="(max-width: 1280px) 100vw, 1280px"
        className="object-cover"
        draggable={false}
      />

      {/* Before image (clipped on top) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* Before pill */}
      <span className="absolute top-4 left-4 rounded-full bg-dark px-3 py-1 text-xs font-medium text-white">
        Before
      </span>
      {/* After pill */}
      <span className="absolute top-4 right-4 rounded-full bg-dark px-3 py-1 text-xs font-medium text-white">
        After
      </span>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        aria-hidden="true"
      />

      {/* Drag handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Drag to compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-border bg-white"
        style={{ left: `${position}%` }}
      >
        <ChevronLeft className="h-4 w-4 text-dark" aria-hidden="true" />
        <ChevronRight className="h-4 w-4 text-dark" aria-hidden="true" />
      </div>
    </div>
  );
}
