"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, User, GraduationCap, Crown, Building2, Check } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const roles = [
  { id: "mentee", label: "Mentee", desc: "I want to grow", icon: GraduationCap, next: "/onboarding/mentee" },
  { id: "mentor", label: "Mentor", desc: "I want to guide", icon: Crown, next: "/onboarding/mentor" },
  { id: "admin", label: "HR Admin", desc: "I run the program", icon: Building2, next: "/dashboard/admin" },
];

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState("mentee");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const next = roles.find((r) => r.id === role)?.next ?? "/dashboard/mentee";
    setTimeout(() => router.push(`/verify-otp?next=${encodeURIComponent(next)}`), 800);
  }

  return (
    <AuthShell title="Join She Shine" subtitle="Create your account and start to shine.">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <span className="mb-1.5 block text-sm font-medium text-plum-900">I am joining as…</span>
          <div className="grid grid-cols-3 gap-2">
            {roles.map((r) => {
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "focus-brand relative flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all",
                    active
                      ? "border-purple bg-purple/8 shadow-sm"
                      : "border-line bg-white/60 hover:border-purple/40"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="role-check"
                      className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full gradient-brand text-white"
                    >
                      <Check className="h-2.5 w-2.5" />
                    </motion.span>
                  )}
                  <r.icon className={cn("h-5 w-5", active ? "text-purple" : "text-ink-soft")} />
                  <span className="text-xs font-semibold text-plum-900">{r.label}</span>
                  <span className="text-[10px] leading-tight text-ink-soft">{r.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Input label="Full name" required placeholder="Aanya Mehra" icon={<User className="h-4.5 w-4.5" />} />
        <Input
          label="Work email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          icon={<Mail className="h-4.5 w-4.5" />}
        />
        <Input
          label="Password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Create a password"
          helper="At least 8 characters with a number."
          icon={<Lock className="h-4.5 w-4.5" />}
        />
        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Create account
        </Button>
        <p className="text-center text-xs text-ink-soft">
          By joining you agree to our Terms & Privacy Policy.
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        Already a member?{" "}
        <Link href="/login" className="font-semibold text-purple hover:text-plum">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
