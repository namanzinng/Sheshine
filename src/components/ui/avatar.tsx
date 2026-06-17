import { cn, initials } from "@/lib/utils";

const SIZES = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
  xl: "h-24 w-24 text-2xl",
} as const;

/** Gradient monogram avatar — deterministic hue per name, no external images. */
export function Avatar({
  name,
  size = "md",
  ring = false,
  className,
}: {
  name: string;
  size?: keyof typeof SIZES;
  ring?: boolean;
  className?: string;
}) {
  const palettes = [
    "linear-gradient(135deg,#9b59b6,#5b2c6f)",
    "linear-gradient(135deg,#e8b4a0,#d99a82)",
    "linear-gradient(135deg,#7d3c98,#d4af37)",
    "linear-gradient(135deg,#5b2c6f,#9b59b6)",
    "linear-gradient(135deg,#d4af37,#e8b4a0)",
  ];
  const idx = name.charCodeAt(0) % palettes.length;
  return (
    <span
      className={cn(
        "inline-grid place-items-center rounded-full font-semibold text-white shadow-md",
        SIZES[size],
        ring && "ring-2 ring-white ring-offset-2 ring-offset-transparent",
        className
      )}
      style={{ backgroundImage: palettes[idx] }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
