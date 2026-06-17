"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Circle,
  StickyNote,
  ListChecks,
  FileText,
  BookHeart,
  Plus,
  Download,
  Video,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sessions } from "@/lib/data";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "tasks", label: "Tasks", icon: ListChecks },
  { id: "docs", label: "Documents", icon: FileText },
  { id: "reflections", label: "Reflections", icon: BookHeart },
] as const;

type TabId = (typeof TABS)[number]["id"];

const initialTasks = [
  { id: 1, label: "Draft your leadership vision statement", done: true },
  { id: 2, label: "Map your top 5 stakeholders", done: true },
  { id: 3, label: "Shadow a senior leader meeting", done: false },
  { id: 4, label: "Prepare 3 questions for next session", done: false },
];

const notes = [
  { author: "Dr. Aanya Mehra", time: "Mar 18", text: "Ria showed real growth in framing trade-offs. Next: practise saying 'no' to protect focus." },
  { author: "Ria Sharma", time: "Mar 18", text: "Key takeaway — lead with the decision, then the rationale. Going to try this in standups." },
];

const docs = [
  { name: "Leadership Vision.pdf", size: "240 KB" },
  { name: "Stakeholder Map.fig", size: "1.2 MB" },
  { name: "360 Feedback Summary.pdf", size: "180 KB" },
];

const reflections = [
  { time: "Week 10", mood: "Confident", text: "I led my first cross-team sync and it landed. The prep framework Aanya shared made all the difference." },
  { time: "Week 8", mood: "Stretched", text: "Negotiation role-play was uncomfortable — but I see now that discomfort is where the growth is." },
];

export default function SessionsPage() {
  const [selected, setSelected] = useState(3);
  const [tab, setTab] = useState<TabId>("notes");
  const [tasks, setTasks] = useState(initialTasks);
  const session = sessions.find((s) => s.month === selected)!;

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Session Management"
        title="Your six-month journey"
        subtitle="Every session, note, task and reflection — captured in one living timeline."
        actions={
          <Button size="sm" variant="glass">
            <Download className="h-4 w-4" /> Export journey
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Timeline rail */}
        <div className="relative">
          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-purple via-lavender to-rose" />
          <ol className="space-y-2">
            {sessions.map((s) => {
              const Icon =
                s.status === "completed" ? CheckCircle2 : s.status === "active" ? Clock : Circle;
              const active = s.month === selected;
              return (
                <li key={s.month}>
                  <button
                    onClick={() => setSelected(s.month)}
                    className={cn(
                      "focus-brand relative flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors",
                      active ? "glass-strong" : "hover:bg-white/50"
                    )}
                  >
                    <span
                      className={cn(
                        "z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full ring-4 ring-[#f8f6fa]",
                        s.status === "completed"
                          ? "gradient-brand text-white"
                          : s.status === "active"
                          ? "gradient-gold text-plum-900 animate-pulse-ring"
                          : "border border-line bg-white text-ink-soft/50"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft/70">
                          Month {s.month}
                        </span>
                        {s.status === "active" && <Badge variant="gold" size="sm">In progress</Badge>}
                      </div>
                      <div className={cn("truncate text-sm font-semibold", active ? "text-plum-900" : "text-ink")}>
                        {s.title}
                      </div>
                    </div>
                    <span className="text-xs text-ink-soft">{s.date}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Detail panel */}
        <GlassCard className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={session.month}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="plum" size="sm">Month {session.month}</Badge>
                    <Badge variant="lavender" size="sm">{session.theme}</Badge>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-plum-900">{session.title}</h2>
                  <p className="mt-1 text-sm text-ink-soft">{session.summary}</p>
                </div>
                {session.status !== "upcoming" && (
                  <Button size="sm" variant={session.status === "active" ? "primary" : "outline"}>
                    <Video className="h-4 w-4" /> {session.status === "active" ? "Join session" : "Recording"}
                  </Button>
                )}
              </div>

              {/* Tabs */}
              <div className="mt-6 flex gap-1 rounded-2xl bg-plum/6 p-1">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "focus-brand relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      tab === t.id ? "text-plum-900" : "text-ink-soft hover:text-plum"
                    )}
                  >
                    {tab === t.id && (
                      <motion.span
                        layoutId="session-tab"
                        className="absolute inset-0 -z-10 rounded-xl bg-white shadow-sm"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <t.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{t.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    {tab === "notes" && (
                      <div className="space-y-3">
                        {notes.map((n, i) => (
                          <div key={i} className="rounded-2xl border border-line/70 bg-white/50 p-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-plum-900">{n.author}</span>
                              <span className="text-xs text-ink-soft">{n.time}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{n.text}</p>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <input
                            placeholder="Add a note…"
                            className="h-11 flex-1 rounded-2xl border border-line bg-white/60 px-4 text-sm focus:border-purple focus:outline-none focus:ring-4 focus:ring-purple/15"
                          />
                          <Button size="md"><Plus className="h-4 w-4" /> Add</Button>
                        </div>
                      </div>
                    )}

                    {tab === "tasks" && (
                      <div className="space-y-2">
                        {tasks.map((t) => (
                          <button
                            key={t.id}
                            onClick={() =>
                              setTasks((ts) => ts.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))
                            }
                            className="focus-brand flex w-full items-center gap-3 rounded-2xl border border-line/70 bg-white/50 p-3.5 text-left transition-colors hover:bg-white/70"
                          >
                            <span
                              className={cn(
                                "grid h-5 w-5 place-items-center rounded-md border transition-colors",
                                t.done ? "gradient-brand border-transparent text-white" : "border-ink-soft/40"
                              )}
                            >
                              {t.done && <CheckCircle2 className="h-3.5 w-3.5" />}
                            </span>
                            <span className={cn("text-sm", t.done ? "text-ink-soft line-through" : "text-plum-900")}>
                              {t.label}
                            </span>
                          </button>
                        ))}
                        <p className="pt-1 text-xs text-ink-soft">
                          {tasks.filter((t) => t.done).length}/{tasks.length} complete
                        </p>
                      </div>
                    )}

                    {tab === "docs" && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {docs.map((d) => (
                          <div
                            key={d.name}
                            className="flex items-center gap-3 rounded-2xl border border-line/70 bg-white/50 p-3.5 transition-colors hover:bg-white/70"
                          >
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-lavender-soft text-purple">
                              <FileText className="h-5 w-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-medium text-plum-900">{d.name}</div>
                              <div className="text-xs text-ink-soft">{d.size}</div>
                            </div>
                            <Download className="h-4 w-4 text-ink-soft" />
                          </div>
                        ))}
                        <button className="focus-brand grid place-items-center gap-1 rounded-2xl border-2 border-dashed border-line p-4 text-ink-soft transition-colors hover:border-purple/50 hover:text-purple">
                          <Plus className="h-5 w-5" />
                          <span className="text-xs font-medium">Upload document</span>
                        </button>
                      </div>
                    )}

                    {tab === "reflections" && (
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
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </GlassCard>
      </div>
    </div>
  );
}
