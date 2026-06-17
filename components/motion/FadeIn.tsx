"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { FADE_UP_ANIMATION_VARIANTS } from "@/lib/animations";

export function FadeIn({
  children,
  className,
  delay = 0,
  noVertical = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  noVertical?: boolean;
}) {
  const variants: any = noVertical
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.6, delay } },
      }
    : {
        hidden: { ...FADE_UP_ANIMATION_VARIANTS.hidden },
        show: {
          ...FADE_UP_ANIMATION_VARIANTS.show,
          transition: {
            ...FADE_UP_ANIMATION_VARIANTS.show.transition,
            delay,
          },
        },
      };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
