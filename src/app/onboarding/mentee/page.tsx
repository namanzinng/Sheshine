"use client";

import { useState } from "react";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import {
  ChipSelect,
  OptionCards,
  TextArea,
  RatingRow,
  OnboardingSuccess,
} from "@/components/onboarding/fields";

const STEPS = [
  { label: "Your Goals", title: "What are you aiming for?", subtitle: "Pick the goals that excite you most. We'll match a mentor who's been there." },
  { label: "Competencies", title: "Where are you today?", subtitle: "Rate yourself honestly — this is your baseline, not a judgement." },
  { label: "Aspirations", title: "Your career aspirations", subtitle: "Paint the picture. Where do you want to be in three years?" },
  { label: "Development Areas", title: "What do you want to grow?", subtitle: "The skills you'd love to strengthen this cohort." },
  { label: "Mentor Preferences", title: "Your ideal mentor", subtitle: "Help us find your perfect match." },
  { label: "Review", title: "Review & submit", subtitle: "Looks good? Let's find your mentor." },
];

const GOALS = [
  "Get promoted", "Move into management", "Build executive presence", "Switch functions",
  "Lead a big initiative", "Grow my network", "Work-life integration", "Build confidence",
];

const COMPETENCIES = [
  "Strategic Thinking", "Executive Presence", "Decision Making",
  "Influence & Negotiation", "Team Leadership", "Resilience",
];

const DEV_AREAS = [
  "Public speaking", "Delegation", "Strategic thinking", "Negotiation",
  "Saying no", "Personal brand", "Stakeholder management", "Decision making",
];

const FUNCTIONS = [
  { id: "tech", label: "Technology" },
  { id: "marketing", label: "Marketing" },
  { id: "finance", label: "Finance" },
  { id: "product", label: "Product" },
  { id: "ops", label: "Operations" },
  { id: "any", label: "Any function", desc: "I'm open" },
];

const STYLES = [
  { id: "direct", label: "Direct & challenging", desc: "Push me to grow" },
  { id: "supportive", label: "Supportive & nurturing", desc: "Encourage me" },
  { id: "structured", label: "Structured & goal-driven", desc: "Keep me accountable" },
  { id: "flexible", label: "Flexible & exploratory", desc: "Let's figure it out" },
];

export default function MenteeOnboarding() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    goals: ["Move into management"] as string[],
    ratings: Object.fromEntries(COMPETENCIES.map((c) => [c, 3])) as Record<string, number>,
    aspiration: "",
    devAreas: ["Strategic thinking"] as string[],
    fn: "tech",
    style: "structured",
  });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  function next() {
    if (step === STEPS.length - 1) {
      setSubmitting(true);
      setTimeout(() => setDone(true), 1000);
    } else setStep((s) => s + 1);
  }

  if (done) {
    return (
      <OnboardingSuccess
        title="Welcome to She Shine! ✦"
        message="Your profile is ready. Our Smart Matching engine is finding mentors who fit your goals — explore them now or wait for your curated shortlist."
        primaryHref="/discover"
        primaryLabel="Discover your mentors"
      />
    );
  }

  return (
    <OnboardingShell
      programTitle="Mentee Onboarding"
      steps={STEPS.map((s) => s.label)}
      current={step}
      stepTitle={STEPS[step].title}
      stepSubtitle={STEPS[step].subtitle}
      onBack={() => setStep((s) => Math.max(0, s - 1))}
      onNext={next}
      submitting={submitting}
    >
      {step === 0 && (
        <ChipSelect options={GOALS} value={form.goals} onChange={(v) => set("goals", v)} max={4} />
      )}

      {step === 1 && (
        <div className="space-y-4 rounded-2xl border border-line/70 bg-white/50 p-5">
          {COMPETENCIES.map((c) => (
            <RatingRow
              key={c}
              label={c}
              value={form.ratings[c]}
              onChange={(v) => set("ratings", { ...form.ratings, [c]: v })}
            />
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <TextArea
            label="My three-year vision"
            placeholder="e.g. I want to be leading a product team, shipping work I'm proud of and mentoring others the way I was mentored."
            value={form.aspiration}
            onChange={(e) => set("aspiration", e.target.value)}
          />
          <div className="rounded-2xl bg-lavender-soft/60 p-4 text-sm text-plum-900">
            <span className="font-semibold">Tip:</span> The clearer your vision, the sharper your
            match. Dream a little.
          </div>
        </div>
      )}

      {step === 3 && (
        <ChipSelect options={DEV_AREAS} value={form.devAreas} onChange={(v) => set("devAreas", v)} max={5} />
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div>
            <span className="mb-2 block text-sm font-medium text-plum-900">Preferred mentor function</span>
            <OptionCards options={FUNCTIONS} value={form.fn} onChange={(v) => set("fn", v)} />
          </div>
          <div>
            <span className="mb-2 block text-sm font-medium text-plum-900">Mentoring style that suits you</span>
            <OptionCards options={STYLES} value={form.style} onChange={(v) => set("style", v)} />
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-3">
          {[
            ["Goals", form.goals.join(", ") || "—"],
            ["Top strength", topRated(form.ratings)],
            ["Aspiration", form.aspiration || "—"],
            ["Growth areas", form.devAreas.join(", ") || "—"],
            ["Preferred function", FUNCTIONS.find((f) => f.id === form.fn)?.label ?? "—"],
            ["Mentoring style", STYLES.find((s) => s.id === form.style)?.label ?? "—"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-4 rounded-2xl border border-line/70 bg-white/50 p-4">
              <span className="w-32 shrink-0 text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
                {k}
              </span>
              <span className="text-sm text-plum-900">{v}</span>
            </div>
          ))}
        </div>
      )}
    </OnboardingShell>
  );
}

function topRated(ratings: Record<string, number>) {
  const sorted = Object.entries(ratings).sort((a, b) => b[1] - a[1]);
  return sorted[0] ? `${sorted[0][0]} (${sorted[0][1]}/5)` : "—";
}
