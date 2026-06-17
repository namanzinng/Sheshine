"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, PartyPopper, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { cn } from "@/lib/utils";

/** Multi-select pill group. */
export function ChipSelect({
  options,
  value,
  onChange,
  max,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  max?: number;
}) {
  function toggle(opt: string) {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else if (!max || value.length < max) onChange([...value, opt]);
  }
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value.includes(opt);
        const disabled = !active && !!max && value.length >= max;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            disabled={disabled}
            className={cn(
              "focus-brand inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all",
              active
                ? "gradient-brand border-transparent text-white shadow-sm"
                : "border-line bg-white/60 text-ink-soft hover:border-purple/40 hover:text-plum",
              disabled && "cursor-not-allowed opacity-40"
            )}
          >
            {active && <Check className="h-3.5 w-3.5" />}
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/** Single-select card group (icon optional). */
export function OptionCards({
  options,
  value,
  onChange,
}: {
  options: { id: string; label: string; desc?: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            className={cn(
              "focus-brand relative rounded-2xl border p-4 text-left transition-all",
              active ? "border-purple bg-purple/8 shadow-sm" : "border-line bg-white/60 hover:border-purple/40"
            )}
          >
            {active && (
              <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full gradient-brand text-white">
                <Check className="h-3 w-3" />
              </span>
            )}
            <div className="font-semibold text-plum-900">{o.label}</div>
            {o.desc && <div className="mt-0.5 text-sm text-ink-soft">{o.desc}</div>}
          </button>
        );
      })}
    </div>
  );
}

/** Labeled textarea. */
export function TextArea({
  label,
  helper,
  ...props
}: { label?: string; helper?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      {label && <label className="mb-1.5 block text-sm font-medium text-plum-900">{label}</label>}
      <textarea
        rows={4}
        className="w-full rounded-2xl border border-line bg-white/70 px-4 py-3 text-[15px] text-ink shadow-sm transition-all placeholder:text-ink-soft/50 focus:border-purple focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple/15"
        {...props}
      />
      {helper && <p className="mt-1.5 text-xs text-ink-soft">{helper}</p>}
    </div>
  );
}

/** 1–5 rating selector for competencies. */
export function RatingRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-medium text-plum-900">{label}</span>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`${label}: ${n} of 5`}
            className={cn(
              "h-7 w-7 rounded-lg text-xs font-semibold transition-all",
              n <= value ? "gradient-brand text-white shadow-sm" : "bg-plum/8 text-ink-soft hover:bg-plum/15"
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Completion screen shown after a wizard submits. */
export function OnboardingSuccess({
  title,
  message,
  primaryHref,
  primaryLabel,
}: {
  title: string;
  message: string;
  primaryHref: string;
  primaryLabel: string;
}) {
  return (
    <main className="bg-aurora relative grid min-h-dvh place-items-center overflow-hidden px-6">
      <Confetti count={70} />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong relative w-full max-w-md rounded-3xl p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 15, delay: 0.15 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full gradient-gold shadow-glow"
        >
          <PartyPopper className="h-10 w-10 text-plum-900" />
        </motion.div>
        <h1 className="mt-6 font-display text-3xl font-semibold text-plum-900">{title}</h1>
        <p className="mt-3 text-ink-soft">{message}</p>
        <Link href={primaryHref}>
          <Button size="lg" className="mt-7 w-full">
            {primaryLabel} <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </motion.div>
    </main>
  );
}
