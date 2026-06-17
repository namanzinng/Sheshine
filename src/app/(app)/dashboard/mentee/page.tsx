import Link from "next/link";
import {
  CalendarPlus,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  MessageCircle,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { ProgressRing, ProgressBar } from "@/components/ui/progress";
import { BarCompare } from "@/components/charts/charts";
import { mentors, smartGoals, sessions, competencies } from "@/lib/data";

const mentor = mentors[0];

export default function MenteeDashboard() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Mentee Workspace"
        title="Welcome back, Ria ✦"
        subtitle="You're 3 months into your journey — and the growth is showing. Keep going."
        actions={
          <>
            <Link href="/sessions">
              <Button variant="glass" size="sm">
                <Clock className="h-4 w-4" /> View timeline
              </Button>
            </Link>
            <Button size="sm">
              <CalendarPlus className="h-4 w-4" /> Book a session
            </Button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Assigned mentor */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
              Your Mentor
            </span>
            <Badge variant="success" size="sm">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Active pairing
            </Badge>
          </div>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Avatar name={mentor.name} size="xl" ring />
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-plum-900">{mentor.name}</h3>
              <p className="text-sm text-ink-soft">
                {mentor.title} · {mentor.company}
              </p>
              <p className="mt-2 text-sm italic text-purple">“{mentor.philosophy}”</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {mentor.expertise.map((e) => (
                  <Badge key={e} size="sm">
                    {e}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <Button size="sm" variant="outline">
                <MessageCircle className="h-4 w-4" /> Message
              </Button>
              <Link href="/sessions">
                <Button size="sm" variant="ghost">
                  Sessions <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </GlassCard>

        {/* Progress ring */}
        <GlassCard className="flex flex-col items-center justify-center p-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
            Journey Progress
          </span>
          <div className="my-3">
            <ProgressRing value={50} label="50%" sublabel="Month 3 of 6" size={150} />
          </div>
          <p className="text-sm text-ink-soft">You&apos;re right on track. Mid-review is next.</p>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* SMART goals */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">SMART Goals</h3>
            <Badge variant="lavender" size="sm" className="ml-auto">
              {smartGoals.filter((g) => g.progress >= 100).length}/{smartGoals.length} complete
            </Badge>
          </div>
          <div className="space-y-4">
            {smartGoals.map((g) => (
              <div key={g.title}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-plum-900">{g.title}</span>
                  <Badge
                    size="sm"
                    variant={g.status === "Ahead" ? "success" : g.status === "At risk" ? "warning" : "lavender"}
                  >
                    {g.status}
                  </Badge>
                </div>
                <ProgressBar value={g.progress} showLabel tone={g.status === "At risk" ? "rose" : "brand"} />
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Monthly journey */}
        <GlassCard className="p-6">
          <h3 className="mb-4 font-display text-lg font-semibold text-plum-900">Monthly Journey</h3>
          <ol className="space-y-3">
            {sessions.map((s) => {
              const Icon =
                s.status === "completed" ? CheckCircle2 : s.status === "active" ? Clock : Circle;
              return (
                <li key={s.month} className="flex items-center gap-3">
                  <Icon
                    className={
                      s.status === "completed"
                        ? "h-5 w-5 text-success"
                        : s.status === "active"
                        ? "h-5 w-5 text-purple"
                        : "h-5 w-5 text-ink-soft/40"
                    }
                  />
                  <div className="flex-1">
                    <div
                      className={
                        s.status === "upcoming"
                          ? "text-sm text-ink-soft/60"
                          : "text-sm font-medium text-plum-900"
                      }
                    >
                      {s.title}
                    </div>
                  </div>
                  <span className="text-xs text-ink-soft">{s.date}</span>
                </li>
              );
            })}
          </ol>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Learning progress */}
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="mb-4 font-display text-lg font-semibold text-plum-900">
            Competency Growth
          </h3>
          <BarCompare data={competencies.slice(0, 4)} />
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-lavender" /> Baseline
            <span className="ml-3 h-2.5 w-2.5 rounded-full gradient-brand" /> Now
          </p>
        </GlassCard>

        {/* Motivational insight */}
        <GlassCard tone="dark" className="relative overflow-hidden p-6">
          <div className="ring-shine animate-spin-slow pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-xl" />
          <Sparkles className="h-7 w-7 text-gold" />
          <h3 className="mt-3 font-display text-lg font-semibold">Insight of the week</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Your <strong className="text-gold">Team Leadership</strong> score jumped 32 points — the
            biggest gain in your cohort. Channel that momentum into Month 4&apos;s coaching session.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Top 10% in cohort
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
