"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, FieldProps>(
  ({ className, label, helper, error, icon, type = "text", id, ...props }, ref) => {
    const [show, setShow] = React.useState(false);
    const reactId = React.useId();
    const inputId = id ?? reactId;
    const isPassword = type === "password";
    const resolvedType = isPassword ? (show ? "text" : "password") : type;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-plum-900">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft/60">
              {icon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            type={resolvedType}
            aria-invalid={!!error}
            className={cn(
              "h-12 w-full rounded-2xl border bg-white/70 px-4 text-[15px] text-ink shadow-sm transition-all placeholder:text-ink-soft/50",
              "focus:border-purple focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple/15",
              icon && "pl-11",
              isPassword && "pr-11",
              error ? "border-danger/60" : "border-line",
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="focus-brand absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ink-soft/70 hover:text-plum"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          )}
        </div>
        {error ? (
          <p className="mt-1.5 text-xs text-danger" role="alert">
            {error}
          </p>
        ) : helper ? (
          <p className="mt-1.5 text-xs text-ink-soft">{helper}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";
