"use client";

import React from "react";
import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
  color: "indigo" | "violet" | "blue" | "green";
}

const KPICard = ({
  icon: Icon,
  label,
  value,
  change,
  positive,
  color,
}: KPICardProps) => {
  const colorVariants = {
    indigo: "bg-indigo-500/20 text-indigo-400",
    violet: "bg-violet-500/20 text-violet-400",
    blue: "bg-blue-500/20 text-blue-400",
    green: "bg-green-500/20 text-green-400",
  };

  return (
    <div className="bg-muted/20 border border-border rounded-2xl p-6 transition-all duration-200 hover:bg-muted/30 group">
      <div className={cn("inline-flex p-2.5 rounded-xl", colorVariants[color])}>
        <Icon size={20} className="group-hover:scale-110 transition-transform" />
      </div>
      
      <p className="text-xs text-muted-foreground mt-4 font-bold uppercase tracking-widest">
        {label}
      </p>
      
      <h3 className="text-3xl font-extrabold text-foreground mt-1 tracking-tight">
        {value}
      </h3>
      
      <div className={cn(
        "rounded-full px-2 py-0.5 text-xs font-medium mt-2 inline-flex items-center gap-1",
        positive ? "text-green-400 bg-green-500/10" : "text-red-400 bg-red-500/10"
      )}>
        {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}
      </div>
    </div>
  );
};

export default KPICard;
