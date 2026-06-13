"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useScrollPosition } from "@/lib/hooks/useScrollPosition";
import { navLinks } from "@/lib/data";

export function Navbar() {
  const scrolled = useScrollPosition(10);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-border bg-cream/90 backdrop-blur-md"
          : "bg-cream"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <Logo size={24} className="text-yellow" />
          <span className="text-lg font-semibold text-dark">
            Top Craft Roofing
          </span>
        </Link>

        {/* Center links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-medium text-dark transition-colors hover:text-yellow"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right CTA */}
        <div className="hidden md:block">
          <Button href="/contact" icon={FileText}>
            Get free quote
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="h-6 w-6 text-dark" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-dark px-6 py-6 md:hidden"
            initial={reduceMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={reduceMotion ? undefined : { y: "-100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Logo size={24} className="text-yellow" />
                <span className="text-lg font-semibold text-white">
                  Top Craft Roofing
                </span>
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X className="h-6 w-6 text-white" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-12 flex flex-col gap-7">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-2xl font-semibold text-white transition-colors hover:text-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button
                href="/contact"
                icon={FileText}
                onClick={() => setMenuOpen(false)}
              >
                Get free quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
