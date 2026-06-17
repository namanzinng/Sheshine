"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MailCheck, ArrowLeft } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  return (
    <AuthShell
      title={sent ? "Check your inbox" : "Reset password"}
      subtitle={
        sent
          ? "We've sent a secure reset link to your email."
          : "Enter your email and we'll send you a reset link."
      }
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/12 text-success">
              <MailCheck className="h-8 w-8" />
            </div>
            <p className="mt-5 text-sm text-ink-soft">
              Didn&apos;t receive it? Check spam, or{" "}
              <button onClick={() => setSent(false)} className="font-semibold text-purple hover:text-plum">
                try again
              </button>
              .
            </p>
            <Link href="/login">
              <Button variant="glass" size="lg" className="mt-6 w-full">
                Back to sign in
              </Button>
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            className="space-y-4"
          >
            <Input
              label="Work email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              icon={<Mail className="h-4.5 w-4.5" />}
            />
            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Send reset link
            </Button>
            <Link
              href="/login"
              className="focus-brand inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-sm font-medium text-ink-soft hover:text-plum"
            >
              <ArrowLeft className="h-4 w-4" /> Back to sign in
            </Link>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthShell>
  );
}
