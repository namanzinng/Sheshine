"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedCounter } from "@/components/ui/counter";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  delta,
  hint,
  icon: Icon,
  index = 0,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: number;
  hint?: string;
  icon?: LucideIcon;
  index?: number;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard hover className="p-5">
        <div className="flex items-start justify-between">
          <span className="text-sm font-medium text-ink-soft">{label}</span>
          {Icon && (
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lavender-soft text-purple">
              <Icon className="h-4.5 w-4.5" />
            </span>
          )}
        </div>
        <div className="mt-3 font-display text-3xl font-semibold text-plum-900">
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
        </div>
        {(delta !== undefined || hint) && (
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            {delta !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
                  up ? "bg-success/12 text-success" : "bg-danger/12 text-danger"
                )}
              >
                {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {up ? "+" : ""}
                {delta}%
              </span>
            )}
            {hint && <span className="text-ink-soft">{hint}</span>}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
