import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badge = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        lavender: "bg-lavender-soft text-plum-700 border border-lavender",
        plum: "gradient-brand text-white",
        gold: "bg-gold-soft/60 text-[#7a5e10] border border-gold/40",
        rose: "bg-rose/25 text-rose-deep border border-rose/40",
        success: "bg-success/12 text-success border border-success/25",
        warning: "bg-warning/12 text-warning border border-warning/25",
        outline: "border border-plum/25 text-plum bg-white/50",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: { variant: "lavender", size: "sm" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badge> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badge({ variant, size }), className)} {...props} />;
}
