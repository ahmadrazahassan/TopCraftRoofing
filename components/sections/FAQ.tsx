"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { faqs, PHONE_HREF } from "@/lib/data";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-cream py-28">
      <div className="mx-auto max-w-[820px] px-6">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="text-[clamp(40px,5vw,64px)] font-bold text-dark">
              <AnimatedText text={"Frequently asked\nquestions"} />
            </h2>
            <p className="mt-3 text-body">
              Everything you need to know before booking your free inspection.
            </p>
          </div>

          <div>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="pr-6 text-xl font-semibold text-dark md:text-[28px]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-6 w-6 flex-shrink-0 text-dark transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          reduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduceMotion ? undefined : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-base leading-relaxed text-body">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* CTA card */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[14px] border border-border p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold text-dark">
                Still have questions?
              </h3>
              <p className="text-body">
                Contact our team today for quick, friendly advice.
              </p>
            </div>
            <Button href={PHONE_HREF} icon={Phone}>
              Schedule Your Free Inspection
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
