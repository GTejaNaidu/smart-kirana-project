"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Variant definitions (class-variance-authority)
// ---------------------------------------------------------------------------
const buttonVariants = cva(
  // Base styles applied to every button
  [
    "relative inline-flex items-center justify-center gap-2",
    "font-medium rounded-2xl overflow-hidden",
    "transition-all duration-200 ease-in-out",
    "focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:opacity-50 disabled:pointer-events-none",
    "select-none",
  ],
  {
    variants: {
      variant: {
        /** Branded gradient CTA */
        primary: [
          "bg-gradient-to-r from-indigo-500 to-violet-600 text-white",
          "shadow-md hover:shadow-[0_0_24px_rgba(99,102,241,0.4)]",
          "hover:from-indigo-400 hover:to-violet-500",
        ],
        /** Subtle frosted-glass secondary action */
        secondary: [
          "bg-white/5 backdrop-blur-sm border border-white/10 text-foreground",
          "hover:bg-white/10 hover:border-white/20",
        ],
        /** Destructive action */
        danger: [
          "bg-red-500 text-white shadow-md",
          "hover:bg-red-600 hover:shadow-[0_0_16px_rgba(239,68,68,0.4)]",
        ],
        /** Transparent background — reveals on hover */
        ghost: [
          "bg-transparent text-muted-foreground",
          "hover:text-foreground hover:bg-accent",
        ],
        /** Underline-style link button */
        link: [
          "bg-transparent text-indigo-400 underline-offset-4",
          "hover:text-indigo-300 hover:underline",
        ],
      },
      size: {
        sm: "px-3 py-1.5 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
        /** Fixed square — perfect for icon-only buttons */
        icon: "w-9 h-9 p-0 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
// `type` + `&` is required here because VariantProps<T> is a computed generic
// type alias — TypeScript interfaces cannot `extends` those directly.
export type ButtonProps = Omit<
  HTMLMotionProps<"button">,
  "onDrag" | "onDragStart" | "onDragEnd" | "children"
> &
  VariantProps<typeof buttonVariants> & {
    /** Show a spinner and block interaction */
    loading?: boolean;
    children?: React.ReactNode;
  };

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      ...motionProps
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...motionProps}
      >
        {/* Loading overlay */}
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center bg-inherit z-10">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span className="sr-only">Loading…</span>
          </span>
        )}

        {/* Content — fades out while loading */}
        <span
          className={cn(
            "flex items-center justify-center gap-2 transition-opacity duration-200",
            loading ? "opacity-0" : "opacity-100"
          )}
        >
          {children}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { buttonVariants };
export default Button;

