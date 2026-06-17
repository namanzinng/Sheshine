"use client";

import Link from "next/link";
import {
  Users,
  CalendarCheck,
  Target,
  Clock3,
  Video,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  CalendarPlus,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress";
import { sessions } from "@/lib/data";

const activeMentees = [
  { name: "Ria Sharma", title: "Software Engineer II", goal: "Step into a tech-lead role", progress: 68, next: "Mar 18, 3:00 PM" },
  { name: "Maya Iyer", title: "Marketing Associate", goal: "Build executive presence", progress: 54, next: "Mar 21, 11:00 AM" },
];

const upcoming = [
  { mentee: "Ria Sharma", topic: "Mid Review · Goal recalibration", when: "Today · 3:00 PM", live: true },
  { mentee: "Maya Iyer", topic: "Executive communication", when: "Thu · 11:00 AM", live: false },
  { mentee: "Ria Sharma", topic: "Coaching deep-dive", when: "Apr 15 · 4:00 PM", live: false },
];

export default function MentorDashboard() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Mentor Workspace"
        title="Good morning, Aanya ✦"
        subtitle="Two rising leaders are counting on you this month. Here's where they stand."
        actions={
          <Button size="sm">
            <CalendarPlus className="h-4 w-4" /> Schedule session
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Active Mentees" value={2} icon={Users} delta={0} hint="of 3 capacity" index={0} />
        <StatCard label="Sessions This Month" value={6} icon={CalendarCheck} delta={20} hint="vs last month" index={1} />
        <StatCard label="Avg Goal Progress" value={61} suffix="%" icon={Target} delta={14} hint="across mentees" index={2} />
        <StatCard label="Hours Mentored" value={48} icon={Clock3} delta={8} hint="this cohort" index={3} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Active mentees */}
        <div className="space-y-5 lg:col-span-2">
          <GlassCard className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-purple" />
              <h3 className="font-display text-lg font-semibold text-plum-900">Active Mentees</h3>
              <Link href="/discover" className="ml-auto text-sm font-medium text-purple hover:text-plum">
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {activeMentees.map((m) => (
                <div
                  key={m.name}
                  className="flex flex-col gap-4 rounded-2xl border border-line/70 bg-white/40 p-4 sm:flex-row sm:items-center"
                >
                  <Avatar name={m.name} size="lg" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-plum-900">{m.name}</h4>
                    <p className="text-sm text-ink-soft">{m.title}</p>
                    <p className="mt-0.5 text-xs text-ink-soft/80">Goal: {m.goal}</p>
                    <div className="mt-2.5">
                      <ProgressBar value={m.progress} showLabel />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    <span className="text-xs text-ink-soft">Next: {m.next}</span>
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-4 w-4" /> Message
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Session tracker */}
          <GlassCard className="p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-plum-900">
              Program Timeline · Cohort 2026
            </h3>
            <div className="flex items-center gap-1.5">
              {sessions.map((s) => (
                <div key={s.month} className="flex-1 text-center">
                  <div
                    className={
                      s.status === "completed"
                        ? "mx-auto grid h-9 w-9 place-items-center rounded-full gradient-brand text-xs font-bold text-white"
                        : s.status === "active"
                        ? "mx-auto grid h-9 w-9 place-items-center rounded-full gradient-brand text-xs font-bold text-white animate-pulse-ring ring-2 ring-white"
                        : "mx-auto grid h-9 w-9 place-items-center rounded-full border border-line bg-white/60 text-xs font-bold text-ink-soft/60"
                    }
                  >
                    {s.status === "completed" ? <CheckCircle2 className="h-4 w-4" /> : s.month}
                  </div>
                  <div className="mt-1.5 hidden text-[10px] font-medium text-ink-soft sm:block">
                    {s.theme}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Upcoming meetings */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Upcoming</h3>
          </div>
          <div className="space-y-3">
            {upcoming.map((u, i) => (
              <div
                key={i}
                className="rounded-2xl border border-line/70 bg-white/40 p-4 transition-colors hover:bg-white/70"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-plum-900">{u.mentee}</span>
                  {u.live ? (
                    <Badge variant="success" size="sm">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Today
                    </Badge>
                  ) : (
                    <span className="text-xs text-ink-soft">{u.when.split(" · ")[0]}</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-ink-soft">{u.topic}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-ink-soft">{u.when}</span>
                  <Button size="sm" variant={u.live ? "primary" : "ghost"}>
                    <Video className="h-3.5 w-3.5" /> {u.live ? "Join" : "Details"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Link href="/sessions">
            <Button variant="glass" size="sm" className="mt-4 w-full">
              Full schedule <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
