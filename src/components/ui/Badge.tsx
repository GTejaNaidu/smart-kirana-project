"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Variant definitions
// ---------------------------------------------------------------------------
const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5",
    "rounded-full border px-2.5 py-0.5",
    "text-[10px] font-semibold uppercase tracking-widest",
    "transition-colors duration-200",
    "whitespace-nowrap select-none",
  ],
  {
    variants: {
      variant: {
        /** Neutral default */
        default:
          "bg-muted/40 text-muted-foreground border-muted/30",

        /** Status: success */
        success:
          "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",

        /** Status: error */
        error:
          "bg-rose-500/10 text-rose-400 border-rose-500/20",

        /** Status: warning */
        warning:
          "bg-amber-500/10 text-amber-400 border-amber-500/20",

        /** Status: info */
        info:
          "bg-sky-500/10 text-sky-400 border-sky-500/20",

        /**
         * HUD / overlay badge — frosted glass feel.
         * Transparent enough to float over any surface without
         * disrupting the visual hierarchy beneath it.
         */
        secondary:
          "bg-white/[0.06] backdrop-blur-md text-foreground/70 border-white/[0.08] " +
          "ring-1 ring-inset ring-white/[0.06]",

        /** Borderline — transparent fill, visible ring */
        outline:
          "bg-transparent text-muted-foreground border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Dot accent colours keyed to variant
const dotColor: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:   "bg-muted-foreground",
  success:   "bg-emerald-400",
  error:     "bg-rose-400",
  warning:   "bg-amber-400",
  info:      "bg-sky-400",
  secondary: "bg-white/40",
  outline:   "bg-muted-foreground/60",
};

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
export type BadgeProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants> & {
    /** Render a small coloured dot before the label */
    dot?: boolean;
  };

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const Badge = ({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) => (
  <div
    className={cn(badgeVariants({ variant }), className)}
    {...props}
  >
    {dot && (
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full shrink-0",
          dotColor[variant ?? "default"]
        )}
        aria-hidden="true"
      />
    )}
    {children}
  </div>
);

Badge.displayName = "Badge";

export { badgeVariants };
export default Badge;

