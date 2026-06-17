import { cn } from "@/lib/utils";

/** She Shine logomark — a faceted "shine" gem formed from an S path. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="She Shine logo"
    >
      <defs>
        <linearGradient id="ss-grad" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0%" stopColor="#9b59b6" />
          <stop offset="55%" stopColor="#5b2c6f" />
          <stop offset="100%" stopColor="#d99a82" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#ss-grad)" />
      {/* sparkle */}
      <path
        d="M20 8.5c.8 4.4 2.6 6.2 7 7-4.4.8-6.2 2.6-7 7-.8-4.4-2.6-6.2-7-7 4.4-.8 6.2-2.6 7-7Z"
        fill="#fff"
        opacity="0.95"
      />
      <circle cx="29.5" cy="11" r="1.6" fill="#e8d59a" />
      <circle cx="12" cy="28" r="1.2" fill="#f3d9ff" />
    </svg>
  );
}

export function Logo({
  className,
  showWordmark = true,
  tone = "ink",
}: {
  className?: string;
  showWordmark?: boolean;
  tone?: "ink" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[1.35rem] font-semibold tracking-tight",
            tone === "light" ? "text-white" : "text-plum-900"
          )}
        >
          She&nbsp;Shine
        </span>
      )}
    </span>
  );
}
