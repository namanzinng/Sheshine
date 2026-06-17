"use client";

import { useState } from "react";
import { Mail, User, Phone, MapPin, Building2, Briefcase, Link2 } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { ChipSelect, OptionCards, TextArea, OnboardingSuccess } from "@/components/onboarding/fields";
import { Input } from "@/components/ui/input";

const STEPS = [
  { label: "Basic Info", title: "Tell us about you", subtitle: "The essentials so we can set up your mentor profile." },
  { label: "Professional Profile", title: "Your professional story", subtitle: "Where you lead today — this helps us match the right mentees." },
  { label: "Expertise", title: "Your areas of expertise", subtitle: "Pick the strengths you're ready to share. Choose up to 6." },
  { label: "Leadership Philosophy", title: "Your leadership philosophy", subtitle: "A few words on how you lead — mentees will see this." },
  { label: "Mentorship Topics", title: "What you'll mentor on", subtitle: "Topics you love guiding others through, plus your capacity." },
  { label: "Review", title: "Review & submit", subtitle: "One last look before you join the network." },
];

const DEPARTMENTS = [
  { id: "tech", label: "Technology" },
  { id: "marketing", label: "Marketing" },
  { id: "finance", label: "Finance" },
  { id: "product", label: "Product" },
  { id: "ops", label: "Operations" },
  { id: "design", label: "Design" },
];

const EXPERTISE = [
  "Leadership", "Scaling Teams", "Product Strategy", "Executive Presence",
  "Negotiation", "Public Speaking", "Career Pivots", "Work-Life Integration",
  "Storytelling", "Decision Making", "Resilience", "Fundraising",
];

const TOPICS = [
  "First-time management", "Strategic thinking", "Influence without authority",
  "Confidence & visibility", "Navigating bias", "Building a personal brand",
  "Promotion readiness", "Difficult conversations",
];

const CAPACITY = [
  { id: "1", label: "1 mentee", desc: "Focused & deep" },
  { id: "2", label: "2 mentees", desc: "Balanced" },
  { id: "3", label: "3 mentees", desc: "High impact" },
];

export default function MentorOnboarding() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "Dr. Aanya Mehra",
    email: "aanya@northstar.tech",
    title: "VP, Engineering",
    company: "Northstar Tech",
    dept: "tech",
    expertise: ["Leadership", "Scaling Teams"] as string[],
    philosophy: "",
    topics: ["Strategic thinking"] as string[],
    capacity: "2",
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
        title="You're in, Aanya! ✦"
        message="Your mentor profile is live. We're finding mentees who'll thrive under your guidance — you'll hear from us within 48 hours."
        primaryHref="/dashboard/mentor"
        primaryLabel="Go to your dashboard"
      />
    );
  }

  return (
    <OnboardingShell
      programTitle="Mentor Onboarding"
      steps={STEPS.map((s) => s.label)}
      current={step}
      stepTitle={STEPS[step].title}
      stepSubtitle={STEPS[step].subtitle}
      onBack={() => setStep((s) => Math.max(0, s - 1))}
      onNext={next}
      submitting={submitting}
    >
      {step === 0 && (
        <div className="space-y-4">
          <Input label="Full name" value={form.name} onChange={(e) => set("name", e.target.value)} icon={<User className="h-4.5 w-4.5" />} />
          <Input label="Work email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} icon={<Mail className="h-4.5 w-4.5" />} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Phone" type="tel" placeholder="+1 555 0100" icon={<Phone className="h-4.5 w-4.5" />} />
            <Input label="Location" placeholder="San Francisco, CA" icon={<MapPin className="h-4.5 w-4.5" />} />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <Input label="Current title" value={form.title} onChange={(e) => set("title", e.target.value)} icon={<Briefcase className="h-4.5 w-4.5" />} />
          <Input label="Company" value={form.company} onChange={(e) => set("company", e.target.value)} icon={<Building2 className="h-4.5 w-4.5" />} />
          <Input label="LinkedIn (optional)" placeholder="linkedin.com/in/…" icon={<Link2 className="h-4.5 w-4.5" />} />
          <div>
            <span className="mb-2 block text-sm font-medium text-plum-900">Department</span>
            <OptionCards options={DEPARTMENTS} value={form.dept} onChange={(v) => set("dept", v)} />
          </div>
        </div>
      )}

      {step === 2 && (
        <ChipSelect options={EXPERTISE} value={form.expertise} onChange={(v) => set("expertise", v)} max={6} />
      )}

      {step === 3 && (
        <div className="space-y-4">
          <TextArea
            label="In your own words…"
            placeholder="e.g. Lead with clarity, listen with intent, and grow people before products."
            helper="2–3 sentences works best."
            value={form.philosophy}
            onChange={(e) => set("philosophy", e.target.value)}
          />
          <div className="rounded-2xl bg-lavender-soft/60 p-4 text-sm text-plum-900">
            <span className="font-semibold">Prompt:</span> What do you believe about leadership that
            you wish someone had told you earlier?
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <ChipSelect options={TOPICS} value={form.topics} onChange={(v) => set("topics", v)} />
          <div>
            <span className="mb-2 block text-sm font-medium text-plum-900">How many mentees can you take?</span>
            <OptionCards
              options={CAPACITY}
              value={form.capacity}
              onChange={(v) => set("capacity", v)}
            />
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-3">
          {[
            ["Name", form.name],
            ["Email", form.email],
            ["Role", `${form.title} · ${form.company}`],
            ["Expertise", form.expertise.join(", ") || "—"],
            ["Philosophy", form.philosophy || "—"],
            ["Topics", form.topics.join(", ") || "—"],
            ["Capacity", `${form.capacity} mentee(s)`],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-4 rounded-2xl border border-line/70 bg-white/50 p-4">
              <span className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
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
