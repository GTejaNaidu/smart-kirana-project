'use client';

import React, { memo, useEffect } from 'react';
import { LucideProps, BarChart2, ArrowRight, Info } from 'lucide-react';
import { ImpactData } from './layoutData';
import { useCounter } from '@/hooks/useCounter';

interface ImpactStatsProps {
  data: ImpactData;
}

const StatItem = memo(({ label, value, format, icon: Icon, trend }: {
  label: string;
  value: number;
  format: (v: number) => string;
  icon: React.ComponentType<LucideProps>;
  trend?: string;
}) => {
  const count = useCounter(0, value, 1.5);
  const [displayValue, setDisplayValue] = React.useState(format(0));

  useEffect(() => {
    return count.on('change', (latest: number) => {
      setDisplayValue(format(Math.round(latest)));
    });
  }, [count, format]);

  return (
    <div className="flex flex-col gap-1 pr-6 border-r border-white/5 last:border-0 last:pr-0">
      <div className="flex items-center gap-2 text-zinc-500">
        <Icon size={14} />
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-white tabular-nums tracking-tight">
          {displayValue}
        </span>
        {trend && (
          <span className="text-[10px] font-bold text-green-500">
            {trend}
          </span>
        )}
      </div>
    </div>
  );
});

StatItem.displayName = 'StatItem';

export const ImpactStats: React.FC<ImpactStatsProps> = ({ data }) => {
  return (
    <div className="h-20 shrink-0 bg-zinc-900 border-b border-white/10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-12">
        <StatItem 
          label="Efficiency" 
          value={data.efficiency} 
          format={(v) => `${v}%`} 
          icon={BarChart2} 
          trend="+12%"
        />
        <StatItem 
          label="Revenue Lift" 
          value={data.revenueLift} 
          format={(v) => `₹${(v/1000).toFixed(1)}k`} 
          icon={ArrowRight} 
          trend="+8.4%"
        />
        <StatItem 
          label="UX Score" 
          value={data.uxScore} 
          format={(v) => `${v}/100`} 
          icon={Info} 
        />
      </div>

      <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
          AI Analysis Active
        </span>
      </div>
    </div>
  );
};
