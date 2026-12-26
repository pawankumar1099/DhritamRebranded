"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="divide-y divide-[#cacacb] border-t border-b border-[#cacacb]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-trigger-${idx}`;

          return (
            <div key={item.q} className="bg-[#ffffff]">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span className="type-heading-md text-[#111111] transition-opacity duration-200 group-hover:opacity-75">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#cacacb] text-[#111111] transition-colors duration-200 group-hover:border-[#111111]"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isOpen && "rotate-45"
                    )}
                  >
                    <path strokeLinecap="round" d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: DHRITAM_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="type-body-md pb-[24px] pr-10 text-[#39393b]">
                      {item.a}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
