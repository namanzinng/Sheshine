"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  Check,
  Star,
  Briefcase,
  Quote,
  Sparkles,
  X as XIcon,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Modal } from "@/components/ui/modal";
import { mentors, type Mentor } from "@/lib/data";
import { cn } from "@/lib/utils";

const departments = ["All", "Technology", "Marketing", "Finance", "Product", "Operations", "Design"];
const MAX_SELECT = 2;

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [profile, setProfile] = useState<Mentor | null>(null);

  const filtered = useMemo(() => {
    return mentors.filter((m) => {
      const matchDept = dept === "All" || m.department === dept;
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.expertise.some((e) => e.toLowerCase().includes(q)) ||
        m.title.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [query, dept]);

  function toggleShortlist(id: string) {
    setShortlist((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }
  function toggleSelect(id: string) {
    setSelected((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id);
      if (s.length >= MAX_SELECT) return s;
      return [...s, id];
    });
  }

  const selectedMentors = mentors.filter((m) => selected.includes(m.id));

  return (
    <div className="mx-auto max-w-7xl pb-28">
      <PageHeader
        eyebrow="Mentor Discovery"
        title="Find the leader who'll champion you"
        subtitle="Shortlist mentors you admire, then select up to two to request as your match."
      />

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, role or expertise…"
            className="h-11 w-full rounded-full border border-line bg-white/60 pl-10 pr-4 text-sm focus:border-purple focus:outline-none focus:ring-4 focus:ring-purple/15"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={cn(
                "focus-brand rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                dept === d
                  ? "gradient-brand text-white shadow-sm"
                  : "border border-line bg-white/50 text-ink-soft hover:border-purple/40 hover:text-plum"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <GlassCard className="grid place-items-center py-20 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-lavender-soft text-purple">
            <Search className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-plum-900">No mentors found</h3>
          <p className="mt-1 text-sm text-ink-soft">Try a different search or department filter.</p>
          <Button variant="ghost" size="sm" className="mt-3" onClick={() => { setQuery(""); setDept("All"); }}>
            Clear filters
          </Button>
        </GlassCard>
      ) : (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => {
              const isSelected = selected.includes(m.id);
              const isShortlisted = shortlist.includes(m.id);
              const full = selected.length >= MAX_SELECT && !isSelected;
              return (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <GlassCard
                    className={cn(
                      "flex h-full flex-col p-6",
                      isSelected && "ring-2 ring-purple"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <Avatar name={m.name} size="lg" ring={isSelected} />
                      <button
                        onClick={() => toggleShortlist(m.id)}
                        className={cn(
                          "focus-brand grid h-9 w-9 place-items-center rounded-full transition-colors",
                          isShortlisted ? "bg-rose/25 text-rose-deep" : "bg-white/60 text-ink-soft/60 hover:text-rose-deep"
                        )}
                        aria-label="Shortlist"
                      >
                        <Heart className={cn("h-4.5 w-4.5", isShortlisted && "fill-current")} />
                      </button>
                    </div>
                    <h3 className="mt-3 font-semibold text-plum-900">{m.name}</h3>
                    <p className="text-sm text-ink-soft">{m.title}</p>
                    <p className="text-xs text-ink-soft/70">{m.company}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <Badge variant="outline" size="sm">{m.department}</Badge>
                      {m.expertise.slice(0, 2).map((e) => (
                        <Badge key={e} size="sm">{e}</Badge>
                      ))}
                    </div>

                    <p className="mt-3 line-clamp-2 flex-1 text-sm italic text-ink-soft">
                      “{m.philosophy}”
                    </p>

                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-1 font-medium text-plum-700">
                        <Star className="h-4 w-4 fill-gold text-gold" /> {m.rating}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink-soft">
                        <Briefcase className="h-3.5 w-3.5" /> {m.experience} yrs
                      </span>
                      <span className="text-xs text-ink-soft">
                        {m.capacity - m.taken} slot{m.capacity - m.taken !== 1 ? "s" : ""} left
                      </span>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button variant="glass" size="sm" className="flex-1" onClick={() => setProfile(m)}>
                        View profile
                      </Button>
                      <Button
                        size="sm"
                        variant={isSelected ? "primary" : "outline"}
                        className="flex-1"
                        disabled={full || !m.available}
                        onClick={() => toggleSelect(m.id)}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4" /> Selected
                          </>
                        ) : !m.available ? (
                          "At capacity"
                        ) : (
                          "Select"
                        )}
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Selection bar */}
      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-0 bottom-4 z-30 mx-auto w-[min(94%,42rem)] px-2"
          >
            <div className="glass-strong flex items-center gap-4 rounded-full p-2.5 pl-5 shadow-lg">
              <div className="flex -space-x-3">
                {selectedMentors.map((m) => (
                  <Avatar key={m.id} name={m.name} size="sm" ring />
                ))}
              </div>
              <div className="flex-1 text-sm">
                <span className="font-semibold text-plum-900">
                  {selected.length}/{MAX_SELECT} mentor{selected.length > 1 ? "s" : ""} selected
                </span>
                <span className="ml-2 hidden text-ink-soft sm:inline">Ready to request your match</span>
              </div>
              <button
                onClick={() => setSelected([])}
                className="focus-brand grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-white/60"
                aria-label="Clear selection"
              >
                <XIcon className="h-4 w-4" />
              </button>
              <Button size="md">
                <Sparkles className="h-4 w-4" /> Confirm selection
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile modal */}
      <Modal open={!!profile} onClose={() => setProfile(null)} className="max-w-xl">
        {profile && (
          <div>
            <div className="flex items-center gap-4">
              <Avatar name={profile.name} size="xl" ring />
              <div>
                <h2 className="font-display text-2xl font-semibold text-plum-900">{profile.name}</h2>
                <p className="text-ink-soft">{profile.title} · {profile.company}</p>
                <div className="mt-2 flex items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-1 font-medium text-plum-700">
                    <Star className="h-4 w-4 fill-gold text-gold" /> {profile.rating}
                  </span>
                  <span className="text-ink-soft">{profile.experience} years experience</span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-lavender-soft/60 p-4">
              <Quote className="h-5 w-5 text-purple" />
              <p className="mt-1.5 text-sm italic text-plum-900">“{profile.philosophy}”</p>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-soft/70">Areas of expertise</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {profile.expertise.map((e) => (
                  <Badge key={e} size="md">{e}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-line/70 bg-white/50 p-3">
                <div className="font-display text-xl font-semibold text-plum-900">{profile.matchScore}%</div>
                <div className="text-xs text-ink-soft">Match score</div>
              </div>
              <div className="rounded-2xl border border-line/70 bg-white/50 p-3">
                <div className="font-display text-xl font-semibold text-plum-900">{profile.competencyMatch}%</div>
                <div className="text-xs text-ink-soft">Competency fit</div>
              </div>
              <div className="rounded-2xl border border-line/70 bg-white/50 p-3">
                <div className="font-display text-xl font-semibold text-plum-900">{profile.capacity - profile.taken}</div>
                <div className="text-xs text-ink-soft">Slots open</div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => toggleShortlist(profile.id)}
              >
                <Heart className={cn("h-4 w-4", shortlist.includes(profile.id) && "fill-rose-deep text-rose-deep")} />
                {shortlist.includes(profile.id) ? "Shortlisted" : "Shortlist"}
              </Button>
              <Button
                className="flex-1"
                disabled={(selected.length >= MAX_SELECT && !selected.includes(profile.id)) || !profile.available}
                onClick={() => { toggleSelect(profile.id); setProfile(null); }}
              >
                {selected.includes(profile.id) ? "Selected" : "Select mentor"}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
