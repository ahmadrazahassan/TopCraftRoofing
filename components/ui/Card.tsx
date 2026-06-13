import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}

/** Flat card surface — no shadow, no gradient. */
export function Card({ children, className = "", padded = true }: CardProps) {
  return (
    <div
      className={`rounded-[14px] bg-card ${padded ? "p-6" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
