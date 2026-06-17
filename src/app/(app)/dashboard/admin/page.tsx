"use client";

import Link from "next/link";
import {
  Users,
  GraduationCap,
  Link2,
  CalendarCheck,
  Star,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Download,
  UserPlus,
  Activity,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AreaTrend, Donut } from "@/components/charts/charts";
import { adminMetrics, monthlyEngagement, funcDiversity } from "@/lib/data";

const metricIcons = [Users, GraduationCap, Link2, CalendarCheck, Star, TrendingUp];

const activity = [
  { name: "Ria Sharma", action: "completed her Mid Review", time: "12m ago" },
  { name: "Priya Nair", action: "accepted 2 new mentees", time: "1h ago" },
  { name: "Maya Iyer", action: "logged a reflection journal", time: "3h ago" },
  { name: "Grace Okoro", action: "scheduled a coaching session", time: "5h ago" },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="HR Administrator"
        title="Program Overview"
        subtitle="Cohort 2026 · A real-time pulse on mentorship health across the organization."
        actions={
          <>
            <Button variant="glass" size="sm">
              <Download className="h-4 w-4" /> Export report
            </Button>
            <Link href="/matching">
              <Button size="sm">
                <UserPlus className="h-4 w-4" /> Run matching
              </Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {adminMetrics.map((m, i) => (
          <StatCard
            key={m.label}
            label={m.label}
            value={m.value}
            suffix={m.suffix}
            prefix={m.prefix}
            decimals={m.decimals}
            delta={m.delta}
            hint={m.hint}
            icon={metricIcons[i]}
            index={i}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Engagement trend */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-plum-900">Session Engagement</h3>
              <p className="text-sm text-ink-soft">Completed sessions over the 2026 cohort</p>
            </div>
            <Badge variant="success" size="md">
              <TrendingUp className="h-3.5 w-3.5" /> +187% YoY
            </Badge>
          </div>
          <AreaTrend data={monthlyEngagement} height={220} />
        </GlassCard>

        {/* Function diversity */}
        <GlassCard className="p-6">
          <h3 className="mb-1 font-display text-lg font-semibold text-plum-900">Function Diversity</h3>
          <p className="mb-5 text-sm text-ink-soft">Mentee distribution by function</p>
          <Donut data={funcDiversity} size={170} />
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Activity feed */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-purple" />
            <h3 className="font-display text-lg font-semibold text-plum-900">Recent Activity</h3>
          </div>
          <ul className="space-y-1">
            {activity.map((a, i) => (
              <li
                key={i}
                className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-white/50"
              >
                <Avatar name={a.name} size="sm" />
                <p className="flex-1 text-sm text-ink">
                  <span className="font-semibold text-plum-900">{a.name}</span> {a.action}
                </p>
                <span className="text-xs text-ink-soft">{a.time}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Smart matching CTA */}
        <GlassCard tone="dark" className="relative flex flex-col overflow-hidden p-6">
          <div className="ring-shine animate-spin-slow pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-xl" />
          <Sparkles className="h-7 w-7 text-gold" />
          <h3 className="mt-3 font-display text-lg font-semibold">Smart Matching</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">
            14 mentees are awaiting pairing. Our engine has pre-scored the best matches on
            competencies, capacity and function diversity.
          </p>
          <Link href="/matching" className="mt-4">
            <Button variant="gold" size="sm" className="w-full">
              Review matches <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
