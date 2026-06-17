"use client";

import { useState } from "react";
import {
  Users,
  GraduationCap,
  Link2,
  CalendarCheck,
  Star,
  TrendingUp,
  Download,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { AreaTrend, Donut, Sparkline } from "@/components/charts/charts";
import { adminMetrics, monthlyEngagement, funcDiversity, mentors } from "@/lib/data";
import { cn } from "@/lib/utils";

const metricIcons = [Users, GraduationCap, Link2, CalendarCheck, Star, TrendingUp];
const ranges = ["Month", "Quarter", "Year"];

export default function AnalyticsPage() {
  const [range, setRange] = useState("Quarter");

  const leaderboard = [...mentors]
    .map((m) => ({
      ...m,
      mentees: m.taken,
      sessionsRun: 8 + m.taken * 6,
      growth: Math.round(m.competencyMatch * 0.4),
    }))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Analytics"
        title="Program intelligence"
        subtitle="Measure what matters — engagement, satisfaction and the growth that proves it's working."
        actions={
          <div className="flex items-center gap-2">
            <div className="flex rounded-full bg-plum/8 p-1">
              {ranges.map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={cn(
                    "focus-brand rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                    range === r ? "gradient-brand text-white shadow-sm" : "text-ink-soft hover:text-plum"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
            <Button size="sm" variant="glass">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {adminMetrics.map((m, i) => (
          <StatCard
            key={m.label}
            label={m.label}
            value={m.value}
            suffix={m.suffix}
            decimals={m.decimals}
            delta={m.delta}
            hint={m.hint}
            icon={metricIcons[i]}
            index={i}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-plum-900">Session Engagement</h3>
              <p className="text-sm text-ink-soft">Completed sessions · {range.toLowerCase()} view</p>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl font-semibold text-plum-900">178</div>
              <Badge variant="success" size="sm">
                <TrendingUp className="h-3 w-3" /> +14%
              </Badge>
            </div>
          </div>
          <AreaTrend data={monthlyEngagement} height={230} />
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="mb-1 font-display text-lg font-semibold text-plum-900">Function Diversity</h3>
          <p className="mb-5 text-sm text-ink-soft">Pairings by function</p>
          <Donut data={funcDiversity} size={170} />
        </GlassCard>
      </div>

      {/* Leaderboard table */}
      <GlassCard className="mt-5 overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-line/60 p-6">
          <h3 className="font-display text-lg font-semibold text-plum-900">Top Mentors</h3>
          <Badge variant="lavender" size="sm">Cohort 2026</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line/60 text-xs uppercase tracking-wider text-ink-soft/70">
                <th className="px-6 py-3 font-semibold">Mentor</th>
                <th className="px-4 py-3 font-semibold">Function</th>
                <th className="px-4 py-3 font-semibold">Mentees</th>
                <th className="px-4 py-3 font-semibold">Sessions</th>
                <th className="px-4 py-3 font-semibold">Rating</th>
                <th className="px-4 py-3 font-semibold">Mentee Growth</th>
                <th className="px-6 py-3 text-right font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((m) => (
                <tr key={m.id} className="border-b border-line/40 transition-colors last:border-0 hover:bg-white/50">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={m.name} size="sm" />
                      <div>
                        <div className="font-semibold text-plum-900">{m.name}</div>
                        <div className="text-xs text-ink-soft">{m.title}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant="outline" size="sm">{m.department}</Badge>
                  </td>
                  <td className="px-4 py-3.5 tabular-nums text-ink">{m.mentees}</td>
                  <td className="px-4 py-3.5 tabular-nums text-ink">{m.sessionsRun}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-plum-700">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" /> {m.rating}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-success">+{m.growth}%</span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Sparkline points={[20, 28, 24, 35, 42, 48, 60]} className="ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
