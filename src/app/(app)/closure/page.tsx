"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Download,
  Share2,
  Sparkles,
  Trophy,
  Crown,
  Target,
  Flame,
  Star,
  Quote,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/counter";
import { Confetti } from "@/components/ui/confetti";
import { LogoMark } from "@/components/ui/logo";

const summary = [
  { label: "Sessions completed", value: 24, suffix: "" },
  { label: "Goals achieved", value: 4, suffix: "/4" },
  { label: "Competency uplift", value: 37, suffix: "%" },
  { label: "Hours invested", value: 96, suffix: "" },
];

const achievements = [
  { icon: Trophy, title: "Goal Crusher", desc: "Completed all 4 SMART goals", tone: "gold" as const },
  { icon: Flame, title: "Consistency Star", desc: "100% session attendance", tone: "rose" as const },
  { icon: Crown, title: "Emerging Leader", desc: "Led 3 cross-team initiatives", tone: "plum" as const },
  { icon: Target, title: "Growth Champion", desc: "Top 10% competency growth", tone: "gold" as const },
];

export default function ClosurePage() {
  const [celebrate, setCelebrate] = useState(true);

  return (
    <div className="relative mx-auto max-w-7xl">
      {celebrate && <Confetti />}

      <PageHeader eyebrow="Program Closure" title="A journey, completed ✦" />

      {/* Hero achievement */}
      <GlassCard tone="dark" className="relative overflow-hidden p-8 text-center sm:p-12">
        <div className="ring-shine animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl" />
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 }}
          className="relative mx-auto grid h-24 w-24 place-items-center rounded-full gradient-gold shadow-glow"
        >
          <Award className="h-12 w-12 text-plum-900" />
          <motion.span
            className="absolute inset-0 rounded-full"
            animate={{ boxShadow: ["0 0 0 0 rgba(212,175,55,0.5)", "0 0 0 24px rgba(212,175,55,0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Congratulations, Ria!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mx-auto mt-3 max-w-lg text-white/75"
        >
          You&apos;ve completed the She Shine leadership mentorship program. You started aspiring —
          you&apos;re finishing unstoppable.
        </motion.p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="gold" size="lg" onClick={() => setCelebrate(true)}>
            <Sparkles className="h-4 w-4" /> Celebrate again
          </Button>
          <Button variant="glass" size="lg" className="text-white">
            <Share2 className="h-4 w-4" /> Share achievement
          </Button>
        </div>
      </GlassCard>

      {/* Success metrics */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summary.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
          >
            <GlassCard hover className="p-5 text-center">
              <div className="font-display text-3xl font-semibold text-plum-900">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium text-ink-soft">{s.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Achievements / badges */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Achievements Unlocked</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 300, damping: 18 }}
                className="rounded-2xl border border-line/70 bg-white/50 p-4 text-center"
              >
                <span
                  className={
                    a.tone === "gold"
                      ? "mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-gold text-plum-900"
                      : a.tone === "rose"
                      ? "mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-rose text-white"
                      : "mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white"
                  }
                >
                  <a.icon className="h-6 w-6" />
                </span>
                <div className="mt-2 text-sm font-semibold text-plum-900">{a.title}</div>
                <div className="text-xs text-ink-soft">{a.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Final feedback */}
        <GlassCard className="flex flex-col p-6">
          <div className="mb-4 flex items-center gap-2">
            <Quote className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Final Feedback</h3>
          </div>
          <p className="flex-1 rounded-2xl bg-lavender-soft/60 p-4 text-sm italic leading-relaxed text-plum-900">
            “Six months ago Ria asked for permission to lead. Today she gives others that permission.
            She is, without question, one of the finest mentees I&apos;ve had the privilege to guide.
            The future is hers.”
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm font-semibold text-plum-700">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-sm text-ink-soft">— Dr. Aanya Mehra, VP Engineering</span>
          </div>
        </GlassCard>
      </div>

      {/* Certificate */}
      <div className="mt-5">
        <div className="mb-3 flex items-center gap-2">
          <Award className="h-5 w-5 text-purple" />
          <h3 className="font-display text-lg font-semibold text-plum-900">Digital Certificate</h3>
          <Button size="sm" variant="outline" className="ml-auto">
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border-2 border-gold/40 bg-aurora p-8 shadow-lg sm:p-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/15 blur-2xl" />
          <div className="relative text-center">
            <LogoMark className="mx-auto h-12 w-12" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-purple">
              Certificate of Completion
            </p>
            <p className="mt-6 text-sm text-ink-soft">This certifies that</p>
            <p className="mt-1 font-display text-4xl font-semibold italic text-gradient">Ria Sharma</p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              has successfully completed the <strong className="text-plum-900">She Shine Women&apos;s
              Leadership Mentorship Program</strong>, demonstrating exceptional growth across strategic
              thinking, executive presence and team leadership.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16">
              <div className="text-center">
                <div className="font-display text-lg font-semibold text-plum-900">Dr. Aanya Mehra</div>
                <div className="mt-1 border-t border-line pt-1 text-xs text-ink-soft">Mentor</div>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-full gradient-gold shadow-glow">
                <CheckCircle2 className="h-8 w-8 text-plum-900" />
              </div>
              <div className="text-center">
                <div className="font-display text-lg font-semibold text-plum-900">She Shine</div>
                <div className="mt-1 border-t border-line pt-1 text-xs text-ink-soft">Cohort 2026</div>
              </div>
            </div>

            <Badge variant="gold" size="md" className="mt-8">
              <Sparkles className="h-3.5 w-3.5" /> Verified · ID SS-2026-0042
            </Badge>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
