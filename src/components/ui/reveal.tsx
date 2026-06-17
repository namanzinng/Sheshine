"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

/** Wrap content to fade+rise into view once on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
  variants = fadeUp,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variants?: Variants;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.25 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers Reveal/motion children as they enter. */
export function StaggerGroup({
  children,
  className,
  delayChildren = 0.05,
  step = 0.08,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  step?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(delayChildren, step)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
