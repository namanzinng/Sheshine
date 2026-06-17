"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Target,
  Users,
  LineChart,
  ShieldCheck,
  Award,
  BookOpen,
  ChevronDown,
  Quote,
  Star,
} from "lucide-react";
import { SiteNav } from "@/components/marketing/site-nav";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { Avatar } from "@/components/ui/avatar";
import { Reveal, StaggerGroup } from "@/components/ui/reveal";
import { AnimatedCounter } from "@/components/ui/counter";
import { fadeUp, scaleIn } from "@/lib/motion";
import { featuredMentors, benefits, testimonials, faqs, sessions } from "@/lib/data";

const benefitIcons = [Target, Users, Sparkles, BookOpen, LineChart, Award];

export default function LandingPage() {
  return (
    <main className="bg-aurora overflow-x-clip">
      <SiteNav />

      {/* ===================== HERO ===================== */}
      <section className="relative px-4 pt-36 pb-20 sm:pt-44">
        {/* floating ambient blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="animate-float-slow absolute -left-20 top-24 h-72 w-72 rounded-full bg-purple/30 blur-3xl" />
          <div className="animate-float-slower absolute right-0 top-10 h-80 w-80 rounded-full bg-rose/30 blur-3xl" />
          <div className="absolute inset-0 bg-grid" />
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <Badge variant="lavender" size="md" className="mx-auto">
              <Sparkles className="h-3.5 w-3.5" />
              Women-only leadership mentorship · 2026 cohort open
            </Badge>
          </Reveal>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-plum-900 sm:text-7xl"
          >
            Empowering Women to
            <br />
            <span className="text-gradient italic">Lead, Grow & Shine</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft"
          >
            A mentorship ecosystem that connects aspiring women professionals with experienced women
            leaders — for structured career growth, leadership development and a community that has
            your back.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="/signup">
              <Button size="lg" className="group">
                Start your journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/discover">
              <Button size="lg" variant="glass">
                Meet the mentors
              </Button>
            </Link>
          </motion.div>

          {/* stat strip */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.55 }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4"
          >
            {[
              { v: 142, s: "", label: "Women leaders mentoring" },
              { v: 318, s: "", label: "Mentees growing" },
              { v: 94, s: "%", label: "Pairing success" },
              { v: 37, s: "%", label: "Avg competency lift" },
            ].map((stat) => (
              <div key={stat.label} className="glass-strong p-5 text-center">
                <div className="font-display text-3xl font-semibold text-plum-900">
                  <AnimatedCounter value={stat.v} suffix={stat.s} />
                </div>
                <div className="mt-1 text-xs font-medium text-ink-soft">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== TRUST STRIP ===================== */}
      <section className="px-6 py-10">
        <Reveal className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft/70">
            Trusted by people teams at forward-thinking organizations
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
            {["Northstar Tech", "Lumen Brands", "Meridian Capital", "Veritas Health", "Black Box"].map(
              (n) => (
                <span key={n} className="font-display text-lg font-semibold text-plum-900/60">
                  {n}
                </span>
              )
            )}
          </div>
        </Reveal>
      </section>

      {/* ===================== PROGRAM OVERVIEW ===================== */}
      <section id="program" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The Program"
            title="A guided path from aspiring to unstoppable"
            sub="She Shine structures mentorship into a six-month journey — so growth is intentional, measurable and celebrated, never left to chance."
          />
          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Match with purpose", desc: "Smart pairing on goals, competencies and function diversity — refined by your HR team." },
              { icon: BookOpen, title: "Grow with structure", desc: "Monthly sessions, SMART goals, tasks and reflections captured in one living timeline." },
              { icon: Award, title: "Graduate with proof", desc: "Track competency growth and finish with a digital certificate and achievement badges." },
            ].map((p) => (
              <motion.div key={p.title} variants={fadeUp}>
                <GlassCard hover className="h-full p-7">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white shadow-md">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-plum-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== BENEFITS ===================== */}
      <section id="benefits" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Why She Shine"
            title="Everything a rising leader needs, in one place"
          />
          <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <motion.div key={b.title} variants={fadeUp}>
                  <GlassCard hover className="group h-full p-6">
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lavender-soft text-plum transition-colors group-hover:gradient-brand group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-plum-900">{b.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{b.desc}</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== FEATURED MENTORS ===================== */}
      <section id="mentors" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Featured Mentors"
            title="Learn from women who've been there"
            sub="Real leaders across technology, marketing, finance and product — ready to invest in the next generation."
          />
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredMentors.map((m) => (
              <motion.div key={m.id} variants={fadeUp}>
                <GlassCard hover className="h-full p-6 text-center">
                  <Avatar name={m.name} size="xl" ring className="mx-auto" />
                  <h3 className="mt-4 font-semibold text-plum-900">{m.name}</h3>
                  <p className="text-sm text-ink-soft">{m.title}</p>
                  <p className="text-xs text-ink-soft/70">{m.company}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {m.expertise.slice(0, 2).map((e) => (
                      <Badge key={e} size="sm">
                        {e}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-plum-700">
                    <Star className="h-4 w-4 fill-gold text-gold" />
                    {m.rating} · {m.experience} yrs
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerGroup>
          <Reveal className="mt-10 text-center">
            <Link href="/discover">
              <Button variant="outline">
                Explore all mentors
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== JOURNEY ===================== */}
      <section id="journey" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="The Journey" title="Six months, six milestones" />
          <div className="relative mt-14">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-purple via-lavender to-rose md:block" />
            <div className="space-y-6 md:space-y-0">
              {sessions.map((s, i) => (
                <Reveal key={s.month} delay={i * 0.05}>
                  <div
                    className={`md:flex md:items-center md:gap-8 ${
                      i % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="md:w-1/2">
                      <GlassCard hover className="p-6">
                        <div className="flex items-center justify-between">
                          <Badge variant="plum" size="sm">
                            Month {s.month}
                          </Badge>
                          <span className="text-xs font-medium text-ink-soft">{s.theme}</span>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-semibold text-plum-900">
                          {s.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.summary}</p>
                      </GlassCard>
                    </div>
                    <div className="relative hidden md:block">
                      <div className="grid h-12 w-12 place-items-center rounded-full gradient-brand text-sm font-bold text-white shadow-glow ring-4 ring-white">
                        {s.month}
                      </div>
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== STORIES ===================== */}
      <section id="stories" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Success Stories" title="Growth you can feel — and measure" />
          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeUp}>
                <GlassCard className="flex h-full flex-col p-7">
                  <Quote className="h-8 w-8 text-lavender" />
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">“{t.quote}”</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-5">
                    <Avatar name={t.name} size="md" />
                    <div>
                      <div className="text-sm font-semibold text-plum-900">{t.name}</div>
                      <div className="text-xs text-ink-soft">{t.role}</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section id="faq" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <FaqItem q={f.q} a={f.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="px-6 py-16">
        <Reveal className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-aurora-dark px-8 py-16 text-center shadow-lg sm:px-16">
            <div className="animate-spin-slow ring-shine pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-2xl" />
            <ShieldCheck className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-5 font-display text-3xl font-semibold text-white sm:text-4xl">
              Your next chapter starts with one connection
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Join She Shine and be matched with a mentor who sees the leader in you — before you do.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/signup">
                <Button size="lg" variant="gold">
                  Join the network
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard/admin">
                <Button size="lg" variant="glass" className="text-white">
                  For HR teams
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- local helpers ---------- */

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-plum-900 sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-ink-soft">{sub}</p>}
    </Reveal>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <GlassCard className="overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="focus-brand flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-plum-900">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-purple transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-ink-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
