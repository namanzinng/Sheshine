"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "ref" | "children"> {
  hover?: boolean;
  tone?: "light" | "strong" | "dark";
  glow?: boolean;
  children?: React.ReactNode;
}

/** The signature surface of the app — frosted glass with optional hover lift. */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = false, tone = "light", glow = false, children, ...props }, ref) => {
    const toneClass =
      tone === "strong" ? "glass-strong" : tone === "dark" ? "glass-dark text-white" : "glass";
    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -6 } : undefined}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={cn(
          "rounded-3xl",
          toneClass,
          hover && "cursor-pointer hover:shadow-lg",
          glow && "shadow-glow",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
GlassCard.displayName = "GlassCard";
