"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hover = true, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={false}
        whileHover={hover ? { y: -6, borderColor: "var(--primary)" } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "bg-card text-card-foreground backdrop-blur-md border border-border rounded-2xl transition-all",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

export default Card;
