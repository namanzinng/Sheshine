"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Horizontal progress bar that grows into view. */
export function ProgressBar({
  value,
  className,
  tone = "brand",
  showLabel = false,
}: {
  value: number;
  className?: string;
  tone?: "brand" | "gold" | "rose";
  showLabel?: boolean;
}) {
  const fill =
    tone === "gold" ? "gradient-gold" : tone === "rose" ? "gradient-rose" : "gradient-brand";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-plum/10">
        <motion.div
          className={cn("h-full rounded-full", fill)}
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {showLabel && (
        <span className="w-10 text-right text-sm font-semibold tabular-nums text-plum-700">
          {value}%
        </span>
      )}
    </div>
  );
}

/** Circular progress ring with an animated sweep. */
export function ProgressRing({
  value,
  size = 120,
  stroke = 10,
  label,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, value) / 100) * c;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`ring-${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9b59b6" />
            <stop offset="100%" stopColor="#5b2c6f" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(91,44,111,0.12)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#ring-${size})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute text-center">
        {label && <div className="font-display text-2xl font-semibold text-plum-900">{label}</div>}
        {sublabel && <div className="text-xs text-ink-soft">{sublabel}</div>}
      </div>
    </div>
  );
}
