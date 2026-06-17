"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Quote, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const proof = [
  { v: "318", l: "women growing" },
  { v: "94%", l: "matched" },
  { v: "4.8/5", l: "satisfaction" },
];

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-aurora-dark p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-float-slow absolute -left-10 top-20 h-72 w-72 rounded-full bg-purple/40 blur-3xl" />
          <div className="animate-float-slower absolute bottom-0 right-0 h-80 w-80 rounded-full bg-rose/30 blur-3xl" />
        </div>
        <Link href="/" className="relative focus-brand w-fit rounded-full">
          <Logo tone="light" />
        </Link>

        <div className="relative max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Quote className="h-10 w-10 text-gold" />
            <p className="mt-4 font-display text-2xl font-medium leading-snug">
              “She Shine gave me a mentor who saw the leader in me before I did. Eight months later I
              was promoted to Director.”
            </p>
            <p className="mt-5 text-sm text-white/70">Anika Reddy · Director, Engineering</p>
          </motion.div>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {proof.map((p) => (
              <div key={p.l} className="glass-dark rounded-2xl p-4">
                <div className="font-display text-2xl font-semibold text-gold">{p.v}</div>
                <div className="text-xs text-white/60">{p.l}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-white/50">
          <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
          Empowering Women to Lead, Grow & Shine
        </p>
      </aside>

      {/* Form panel */}
      <section className="bg-aurora relative flex items-center justify-center px-6 py-12">
        <Link
          href="/"
          className="focus-brand absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-plum lg:hidden"
        >
          <ArrowLeft className="h-4 w-4" /> Home
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-plum-900">
            {title}
          </h1>
          <p className="mt-2 text-ink-soft">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </section>
    </main>
  );
}
