"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  const reduceMotion = useReducedMotion();

  const itemMotion = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.42, delay, ease: DHRITAM_EASE },
  });

  return (
    <MotionConfig reducedMotion="user">
      <header className="border-b border-[#cacacb] bg-[#ffffff] pt-12 pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
          {eyebrow ? (
            <motion.p
              {...itemMotion(0)}
              className="type-caption-md mb-2 text-[#707072]"
            >
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            {...itemMotion(0.05)}
            className="type-heading-xl max-w-3xl text-[#111111]"
          >
            {title}
          </motion.h1>
          {description ? (
            <motion.p
              {...itemMotion(0.1)}
              className="type-body-md mt-3 max-w-2xl text-[#39393b]"
            >
              {description}
            </motion.p>
          ) : null}
          {actions ? (
            <motion.div
              {...itemMotion(0.15)}
              className="mt-6 flex flex-wrap gap-3"
            >
              {actions}
            </motion.div>
          ) : null}
        </div>
      </header>
    </MotionConfig>
  );
}
