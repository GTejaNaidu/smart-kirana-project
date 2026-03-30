"use client";

import React from "react";
import { cn } from "@/lib/utils";

type SkeletonVariant = "text" | "card" | "avatar" | "button";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
}

const Skeleton = ({ variant = "text", className, width, height, ...props }: SkeletonProps) => {
  const baseClass = "animate-pulse bg-muted rounded-2xl";

  if (variant === "card") {
    return (
      <div className={cn("flex flex-col gap-4 p-6 border border-border rounded-2xl bg-muted/20", className)} {...props}>
        <div className="h-40 w-full bg-muted rounded-xl" />
        <div className="h-6 w-3/4 bg-muted rounded-md" />
        <div className="h-4 w-1/2 bg-muted rounded-md" />
        <div className="mt-2 h-10 w-full bg-muted rounded-xl" />
      </div>
    );
  }

  if (variant === "avatar") {
    return (
      <div
        className={cn(baseClass, "rounded-full", className)}
        style={{ width: width || 48, height: height || 48 }}
        {...props}
      />
    );
  }

  if (variant === "button") {
    return (
      <div
        className={cn(baseClass, "h-10 px-6", className)}
        style={{ width: width || 120, height: height || 40 }}
        {...props}
      />
    );
  }

  return (
    <div
      className={cn(baseClass, className)}
      style={{ width: width || "100%", height: height || 16 }}
      {...props}
    />
  );
};

export default Skeleton;
