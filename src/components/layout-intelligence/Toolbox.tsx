'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { toolboxItems } from './layoutData';
import { getIcon } from './IconMap';

interface ToolboxProps {
  onAdd: (item: Record<string, unknown>) => void;
}

export const Toolbox: React.FC<ToolboxProps> = ({ onAdd }) => {
  return (
    <aside className="w-64 h-full bg-zinc-900 border-r border-white/10 flex flex-col shrink-0">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-sm font-semibold text-white">Element Toolbox</h2>
        <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-widest leading-relaxed">
          Drag & drop elements to optimize layout
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {toolboxItems.map((category) => (
          <div key={category.category} className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-1">
              {category.category}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {category.items.map((item) => {
                const Icon = getIcon(item.icon);

                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onAdd(item as Record<string, unknown>)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl border border-white/5 bg-white/[0.02] transition-all hover:border-indigo-500/30 group"
                  >
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                      <Icon size={16} />
                    </div>
                    <span className="text-[10px] font-medium text-zinc-400 group-hover:text-white text-center">
                      {item.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-zinc-950/50 border-t border-white/5">
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 lowercase italic">
          <Info size={12} className="shrink-0" />
          <span>optimized for current flow</span>
        </div>
      </div>
    </aside>
  );
};
