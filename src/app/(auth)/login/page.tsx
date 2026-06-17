"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard/mentee"), 900);
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue your journey.">
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Work email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          icon={<Mail className="h-4.5 w-4.5" />}
          defaultValue="aanya@northstar.tech"
        />
        <Input
          label="Password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          icon={<Lock className="h-4.5 w-4.5" />}
          defaultValue="shineon"
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-ink-soft">
            <input type="checkbox" className="h-4 w-4 accent-[#7d3c98]" defaultChecked />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-medium text-purple hover:text-plum">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Sign in
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink-soft/60">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="glass" size="lg" className="w-full">
        Continue with SSO
      </Button>

      <p className="mt-8 text-center text-sm text-ink-soft">
        New to She Shine?{" "}
        <Link href="/signup" className="font-semibold text-purple hover:text-plum">
          Join the network
        </Link>
      </p>
    </AuthShell>
  );
}
