"use client";

import {
  TrendingUp,
  Target,
  MessageSquareQuote,
  BookHeart,
  Sparkles,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { ProgressRing, ProgressBar } from "@/components/ui/progress";
import { AnimatedCounter } from "@/components/ui/counter";
import { BarCompare } from "@/components/charts/charts";
import { competencies, smartGoals } from "@/lib/data";

const avgGrowth = Math.round(
  competencies.reduce((s, c) => s + (c.now - c.before), 0) / competencies.length
);
const goalsDone = smartGoals.filter((g) => g.progress >= 75).length;

const reflections = [
  { time: "Month 3", mood: "Confident", text: "Halfway in, I finally feel like a leader — not someone waiting for permission to lead." },
  { time: "Month 2", mood: "Stretched", text: "Learning to delegate has been the hardest and most valuable shift so far." },
];

export default function ReviewPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Mid Program Review"
        title="Halfway, and shining"
        subtitle="A clear-eyed look at how far you've come — and where to aim for the second half."
        actions={
          <Button size="sm">
            <ArrowUpRight className="h-4 w-4" /> Share with mentor
          </Button>
        }
      />

      {/* Top analytics */}
      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard tone="dark" className="relative flex flex-col items-center justify-center overflow-hidden p-6 text-center">
          <div className="ring-shine animate-spin-slow pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-xl" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">Overall Growth</span>
          <div className="my-2 font-display text-6xl font-semibold text-gold">
            <AnimatedCounter value={avgGrowth} prefix="+" />
          </div>
          <p className="text-sm text-white/75">average competency uplift across 6 areas</p>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center p-6 text-center">
          <ProgressRing value={(goalsDone / smartGoals.length) * 100} label={`${goalsDone}/${smartGoals.length}`} sublabel="goals on track" size={140} />
          <p className="mt-2 text-sm text-ink-soft">SMART goal completion</p>
        </GlassCard>

        <div className="grid grid-rows-2 gap-5">
          <GlassCard hover className="flex items-center gap-4 p-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender-soft text-purple">
              <TrendingUp className="h-6 w-6" />
            </span>
            <div>
              <div className="font-display text-2xl font-semibold text-plum-900">
                <AnimatedCounter value={12} />
              </div>
              <div className="text-sm text-ink-soft">sessions completed</div>
            </div>
          </GlassCard>
          <GlassCard hover className="flex items-center gap-4 p-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-soft/50 text-[#7a5e10]">
              <Star className="h-6 w-6" />
            </span>
            <div>
              <div className="font-display text-2xl font-semibold text-plum-900">
                <AnimatedCounter value={4.9} decimals={1} />
              </div>
              <div className="text-sm text-ink-soft">mentor rating of your progress</div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Skill development */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Skill Development</h3>
            <span className="ml-auto flex items-center gap-3 text-xs text-ink-soft">
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-lavender" /> Baseline</span>
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full gradient-brand" /> Now</span>
            </span>
          </div>
          <BarCompare data={competencies} />
        </GlassCard>

        {/* Goal completion */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Goal Completion</h3>
          </div>
          <div className="space-y-4">
            {smartGoals.map((g) => (
              <div key={g.title}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-plum-900">{g.title}</span>
                  <span className="text-xs font-semibold tabular-nums text-purple">{g.progress}%</span>
                </div>
                <ProgressBar value={g.progress} tone={g.status === "At risk" ? "rose" : "brand"} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Mentor feedback */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <MessageSquareQuote className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Mentor Feedback</h3>
          </div>
          <div className="flex items-center gap-3">
            <Avatar name="Dr. Aanya Mehra" size="md" />
            <div>
              <div className="text-sm font-semibold text-plum-900">Dr. Aanya Mehra</div>
              <div className="text-xs text-ink-soft">VP Engineering · Your mentor</div>
            </div>
            <div className="ml-auto flex items-center gap-1 text-sm font-semibold text-plum-700">
              <Star className="h-4 w-4 fill-gold text-gold" /> 4.9
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-lavender-soft/60 p-4 text-sm italic leading-relaxed text-plum-900">
            “Ria has transformed how she shows up in rooms. Her strategic framing is sharper, and
            she's started lifting others as she climbs. The second half is about owning bigger bets —
            she's ready.”
          </p>
        </GlassCard>

        {/* Reflection journal */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <BookHeart className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Reflection Journal</h3>
          </div>
          <div className="space-y-3">
            {reflections.map((r, i) => (
              <div key={i} className="rounded-2xl border border-line/70 bg-white/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-plum-900">{r.time}</span>
                  <Badge variant="rose" size="sm">{r.mood}</Badge>
                </div>
                <p className="mt-1.5 text-sm italic leading-relaxed text-ink-soft">“{r.text}”</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
