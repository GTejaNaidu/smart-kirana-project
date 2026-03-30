'use client';

import React from 'react';
import { LayoutItem, CELL_SIZE } from './layoutData';
import { cn } from '@/lib/utils';
import { getIcon } from './IconMap';

interface GridLayerProps {
  items: LayoutItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export const GridLayer: React.FC<GridLayerProps> = ({ items, selectedId, onSelect }) => {
  return (
    <div className="relative w-full h-full lg:min-h-0 min-h-[500px]">
      {items.map((item) => {
        const Icon = getIcon(item.icon);
        const isSelected = selectedId === item.id;

        return (
          <div
            key={item.id}
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item.id);
            }}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(item.id)}
            className={cn(
              "absolute rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center group cursor-pointer outline-none overflow-hidden",
              item.w === 1 && item.h === 1 ? "gap-0.5" : "gap-2",
              isSelected 
                ? "border-indigo-400 bg-indigo-500/30 shadow-[0_0_30px_rgba(129,140,248,0.5)] z-50 scale-105" 
                : cn("border-white/5", item.color, "hover:border-white/20")
            )}
            style={{
              left: item.x * CELL_SIZE,
              top: item.y * CELL_SIZE,
              width: item.w * CELL_SIZE - 8,
              height: item.h * CELL_SIZE - 8,
              margin: 4,
              willChange: 'transform, left, top'
            }}
          >
            {/* Focus Ring for Selection */}
            {isSelected && (
              <div className="absolute inset-[-6px] border border-indigo-500/40 rounded-[22px] animate-pulse" />
            )}

            <div className={cn(
              "rounded-xl bg-white/10 group-hover:scale-110 transition-transform shrink-0 flex items-center justify-center", 
              isSelected && "bg-white/20",
              item.w === 1 && item.h === 1 ? "p-1" : "p-2"
            )}>
              <Icon size={item.w === 1 && item.h === 1 ? 16 : Math.min(item.w, item.h) * 24} />
            </div>
            <span className={cn(
              "font-black text-white uppercase tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity text-center px-0.5 w-full break-words leading-[1.1]",
              item.w === 1 && item.h === 1 ? "text-[6.5px]" : "text-[10px]"
            )}>
              {item.label}
            </span>

            {/* Demand Indicator */}
            {item.demand === 'high' && (
              <div 
                className="absolute top-1 right-1 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)] border border-black/20 z-10 animate-pulse" 
                title="High Demand Area" 
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

