"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function OtpForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard/mentee";
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function setDigit(i: number, v: string) {
    const val = v.replace(/\D/g, "").slice(-1);
    setDigits((d) => {
      const copy = [...d];
      copy[i] = val;
      return copy;
    });
    if (val && i < 5) refs.current[i + 1]?.focus();
  }

  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
  }

  function onPaste(e: React.ClipboardEvent) {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (text) {
      setDigits(text.split("").concat(Array(6).fill("")).slice(0, 6));
      refs.current[Math.min(text.length, 5)]?.focus();
    }
  }

  const complete = digits.every((d) => d !== "");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push(next), 900);
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="flex justify-between gap-2" onPaste={onPaste}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            aria-label={`Digit ${i + 1}`}
            className={cn(
              "h-14 w-full rounded-2xl border bg-white/70 text-center font-display text-2xl font-semibold text-plum-900 shadow-sm transition-all",
              "focus:border-purple focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple/15",
              d ? "border-purple" : "border-line"
            )}
          />
        ))}
      </div>
      <Button type="submit" size="lg" className="mt-6 w-full" loading={loading} disabled={!complete}>
        Verify & continue
      </Button>
      <p className="mt-6 text-center text-sm text-ink-soft">
        Didn&apos;t get a code?{" "}
        <button type="button" className="font-semibold text-purple hover:text-plum">
          Resend in 0:28
        </button>
      </p>
    </form>
  );
}

export default function VerifyOtpPage() {
  return (
    <AuthShell
      title="Verify it's you"
      subtitle="We sent a 6-digit code to your email. Enter it below."
    >
      <Suspense fallback={<div className="h-14 rounded-2xl shimmer" />}>
        <OtpForm />
      </Suspense>
      <p className="mt-4 text-center text-sm text-ink-soft">
        Wrong email?{" "}
        <Link href="/signup" className="font-semibold text-purple hover:text-plum">
          Go back
        </Link>
      </p>
    </AuthShell>
  );
}
