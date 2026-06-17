"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, GripVertical, X, Wand2, Users, Gauge, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { mentors, menteePool, type Mentee } from "@/lib/data";
import { cn } from "@/lib/utils";

function suggestedMentorId(m: Mentee) {
  const sameFn = mentors.find((x) => x.department === m.function && x.available);
  return (sameFn ?? mentors[0]).id;
}

export default function MatchingPage() {
  const [unassigned, setUnassigned] = useState<Mentee[]>(menteePool);
  const [assignments, setAssignments] = useState<Record<string, Mentee[]>>({});
  const [over, setOver] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);

  const slotsLeft = (mentorId: string) => {
    const m = mentors.find((x) => x.id === mentorId)!;
    return m.capacity - m.taken - (assignments[mentorId]?.length ?? 0);
  };

  function assign(mentorId: string, menteeId: string) {
    if (slotsLeft(mentorId) <= 0) return;
    const mentee = unassigned.find((x) => x.id === menteeId);
    if (!mentee) return;
    setUnassigned((u) => u.filter((x) => x.id !== menteeId));
    setAssignments((a) => ({ ...a, [mentorId]: [...(a[mentorId] ?? []), mentee] }));
  }

  function unassign(mentorId: string, menteeId: string) {
    setAssignments((a) => ({
      ...a,
      [mentorId]: (a[mentorId] ?? []).filter((x) => x.id !== menteeId),
    }));
    const mentee = menteePool.find((x) => x.id === menteeId)!;
    setUnassigned((u) => [...u, mentee]);
  }

  function autoMatch() {
    const remaining = [...unassigned];
    const next = { ...assignments };
    for (const mentee of remaining) {
      const mentorId = suggestedMentorId(mentee);
      const m = mentors.find((x) => x.id === mentorId)!;
      const used = m.capacity - m.taken - (next[mentorId]?.length ?? 0);
      if (used > 0) {
        next[mentorId] = [...(next[mentorId] ?? []), mentee];
      }
    }
    const assignedIds = new Set(Object.values(next).flat().map((x) => x.id));
    setAssignments(next);
    setUnassigned((u) => u.filter((x) => !assignedIds.has(x.id)));
  }

  const assignedCount = Object.values(assignments).flat().length;

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Smart Matching"
        title="Pair mentees with their champions"
        subtitle="Drag a mentee onto a mentor — or let the engine pre-score the best matches across competencies, capacity and function diversity."
        actions={
          <Button size="sm" onClick={autoMatch} disabled={unassigned.length === 0}>
            <Wand2 className="h-4 w-4" /> Auto-match all
          </Button>
        }
      />

      {/* progress strip */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl glass px-5 py-3">
        <Gauge className="h-5 w-5 text-purple" />
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-plum-900">Matching progress</span>
            <span className="font-semibold tabular-nums text-purple">
              {assignedCount}/{menteePool.length} paired
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-plum/10">
            <motion.div
              className="h-full rounded-full gradient-brand"
              animate={{ width: `${(assignedCount / menteePool.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Unassigned pool */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Users className="h-4.5 w-4.5 text-purple" />
            <h3 className="font-semibold text-plum-900">Awaiting pairing</h3>
            <Badge variant="lavender" size="sm" className="ml-auto">
              {unassigned.length}
            </Badge>
          </div>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {unassigned.map((m) => {
                const mentor = mentors.find((x) => x.id === suggestedMentorId(m))!;
                return (
                  <motion.div
                    key={m.id}
                    layout
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    draggable
                    onDragStart={(e) => {
                      (e as unknown as DragEvent).dataTransfer?.setData("text/plain", m.id);
                      setDragId(m.id);
                    }}
                    onDragEnd={() => setDragId(null)}
                    className={cn(
                      "cursor-grab active:cursor-grabbing rounded-2xl border border-line bg-white/60 p-4 shadow-sm transition-shadow hover:shadow-md",
                      dragId === m.id && "opacity-50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-4 w-4 shrink-0 text-ink-soft/40" />
                      <Avatar name={m.name} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-plum-900">{m.name}</div>
                        <div className="truncate text-xs text-ink-soft">{m.title}</div>
                      </div>
                      <Badge variant="outline" size="sm">{m.function}</Badge>
                    </div>
                    <div className="mt-3 rounded-xl bg-lavender-soft/50 px-3 py-2">
                      <div className="flex items-center gap-1.5 text-xs text-ink-soft">
                        <Sparkles className="h-3 w-3 text-purple" />
                        AI suggests <span className="font-semibold text-plum-900">{mentor.name.split(" ").slice(-1)}</span>
                        <span className="ml-auto font-semibold text-purple">{m.competencyMatch}%</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {unassigned.length === 0 && (
              <GlassCard className="grid place-items-center py-10 text-center">
                <CheckCircle2 className="h-8 w-8 text-success" />
                <p className="mt-2 text-sm font-medium text-plum-900">All mentees paired!</p>
                <p className="text-xs text-ink-soft">Review and confirm the cohort below.</p>
              </GlassCard>
            )}
          </div>
        </div>

        {/* Mentor drop zones */}
        <div className="grid gap-4 sm:grid-cols-2">
          {mentors.map((mentor) => {
            const assigned = assignments[mentor.id] ?? [];
            const left = slotsLeft(mentor.id);
            const isOver = over === mentor.id;
            return (
              <div
                key={mentor.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(mentor.id);
                }}
                onDragLeave={() => setOver((o) => (o === mentor.id ? null : o))}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData("text/plain");
                  if (left > 0) assign(mentor.id, id);
                  setOver(null);
                }}
                className={cn(
                  "rounded-3xl border-2 border-dashed p-5 transition-all",
                  isOver && left > 0
                    ? "border-purple bg-purple/8 scale-[1.01]"
                    : left <= 0
                    ? "border-line/60 bg-white/30"
                    : "border-line bg-white/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={mentor.name} size="md" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-plum-900">{mentor.name}</div>
                    <div className="text-xs text-ink-soft">{mentor.title} · {mentor.department}</div>
                  </div>
                  <Badge variant={left > 0 ? "success" : "warning"} size="sm">
                    {left > 0 ? `${left} open` : "Full"}
                  </Badge>
                </div>

                {/* capacity dots */}
                <div className="mt-3 flex items-center gap-1.5">
                  {Array.from({ length: mentor.capacity }).map((_, i) => {
                    const usedByBaseline = i < mentor.taken;
                    const usedByNew = i >= mentor.taken && i < mentor.taken + assigned.length;
                    return (
                      <span
                        key={i}
                        className={cn(
                          "h-1.5 flex-1 rounded-full",
                          usedByBaseline ? "bg-lavender" : usedByNew ? "gradient-brand" : "bg-plum/10"
                        )}
                      />
                    );
                  })}
                </div>

                <div className="mt-3 min-h-[44px] space-y-2">
                  <AnimatePresence>
                    {assigned.map((mentee) => (
                      <motion.div
                        key={mentee.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-2 rounded-xl bg-white/70 px-2.5 py-1.5 shadow-sm"
                      >
                        <Avatar name={mentee.name} size="sm" className="h-7 w-7 text-[10px]" />
                        <span className="flex-1 truncate text-xs font-medium text-plum-900">{mentee.name}</span>
                        <Badge variant="success" size="sm">{mentee.competencyMatch}%</Badge>
                        <button
                          onClick={() => unassign(mentor.id, mentee.id)}
                          className="focus-brand grid h-6 w-6 place-items-center rounded-lg text-ink-soft/60 hover:bg-plum/8 hover:text-plum"
                          aria-label="Remove"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {assigned.length === 0 && (
                    <p className="grid h-11 place-items-center text-xs text-ink-soft/50">
                      Drop a mentee here
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
