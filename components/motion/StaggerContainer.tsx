"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { STAGGER_CONTAINER_VARIANTS } from "@/lib/animations";

export function StaggerContainer({
  children,
  className,
  viewportAmount = 0.1,
}: {
  children: ReactNode;
  className?: string;
  viewportAmount?: number;
}) {
  return (
    <motion.div
      variants={STAGGER_CONTAINER_VARIANTS}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: viewportAmount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
