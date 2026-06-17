"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function OnboardingShell({
  programTitle,
  steps,
  current,
  stepTitle,
  stepSubtitle,
  onBack,
  onNext,
  submitting,
  children,
}: {
  programTitle: string;
  steps: string[];
  current: number;
  stepTitle: string;
  stepSubtitle?: string;
  onBack: () => void;
  onNext: () => void;
  submitting?: boolean;
  children: React.ReactNode;
}) {
  const isLast = current === steps.length - 1;
  const pct = Math.round(((current + 1) / steps.length) * 100);

  return (
    <main className="grid min-h-dvh lg:grid-cols-[400px_1fr]">
      {/* Brand / steps panel */}
      <aside className="relative hidden overflow-hidden bg-aurora-dark p-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-float-slow absolute -left-10 top-24 h-72 w-72 rounded-full bg-purple/40 blur-3xl" />
          <div className="animate-float-slower absolute bottom-10 right-0 h-72 w-72 rounded-full bg-rose/25 blur-3xl" />
        </div>
        <Link href="/" className="relative focus-brand w-fit rounded-full">
          <Logo tone="light" />
        </Link>

        <div className="relative mt-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {programTitle}
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold">Let&apos;s set you up to shine</h2>

          <ol className="mt-8 space-y-1">
            {steps.map((s, i) => {
              const done = i < current;
              const active = i === current;
              return (
                <li key={s} className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors",
                      done
                        ? "gradient-gold text-plum-900"
                        : active
                        ? "bg-white text-plum-900"
                        : "border border-white/25 text-white/50"
                    )}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className={cn("text-sm", active ? "font-semibold text-white" : "text-white/55")}>
                    {s}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative mt-auto">
          <div className="mb-2 flex justify-between text-xs text-white/60">
            <span>Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full gradient-gold"
              animate={{ width: `${pct}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            />
          </div>
        </div>
      </aside>

      {/* Content */}
      <section className="bg-aurora flex flex-col">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 lg:hidden">
          <Logo />
          <Link href="/" className="focus-brand grid h-9 w-9 place-items-center rounded-full text-ink-soft">
            <X className="h-5 w-5" />
          </Link>
        </div>
        <div className="px-5 pt-3 lg:hidden">
          <div className="flex justify-between text-xs text-ink-soft">
            <span className="font-medium text-purple">Step {current + 1} of {steps.length}</span>
            <span>{pct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-plum/10">
            <motion.div className="h-full rounded-full gradient-brand" animate={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="flex flex-1 items-start justify-center overflow-y-auto px-5 py-8 sm:px-10">
          <div className="w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-2xl font-semibold tracking-tight text-plum-900 sm:text-3xl">
                  {stepTitle}
                </h1>
                {stepSubtitle && <p className="mt-2 text-ink-soft">{stepSubtitle}</p>}
                <div className="mt-7">{children}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer nav */}
        <div className="sticky bottom-0 border-t border-line/60 bg-white/55 px-5 py-4 backdrop-blur-xl sm:px-10">
          <div className="mx-auto flex max-w-xl items-center justify-between">
            <Button variant="ghost" onClick={onBack} disabled={current === 0}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={onNext} loading={submitting}>
              {isLast ? "Submit application" : "Continue"}
              {!isLast && <ArrowRight className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
