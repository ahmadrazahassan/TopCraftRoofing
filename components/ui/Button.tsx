import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps {
  children: ReactNode;
  icon?: LucideIcon;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  ariaLabel?: string;
}

const baseClasses =
  "group inline-flex items-center justify-center gap-2 rounded-[10px] border border-transparent bg-yellow px-7 py-3.5 font-semibold text-dark transition-colors duration-200 hover:border-yellow hover:bg-dark hover:text-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow";

/**
 * Primary yellow CTA button. Icon renders on the LEFT and nudges right on hover.
 * Renders an anchor when `href` is provided, otherwise a native button.
 */
export function Button({
  children,
  icon: Icon,
  href,
  onClick,
  className = "",
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const content = (
    <>
      {Icon ? (
        <Icon
          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </>
  );

  const classes = `${baseClasses} ${className}`.trim();

  if (href) {
    // Internal routes (incl. "/#anchor") use next/link for client-side nav;
    // tel:, mailto: and bare hashes fall back to a plain anchor.
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
        >
          {content}
        </Link>
      );
    }
    return (
      <a href={href} onClick={onClick} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
