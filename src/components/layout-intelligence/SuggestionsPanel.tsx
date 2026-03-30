'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle, X, ArrowUpRight, MousePointerClick } from 'lucide-react';
import { Suggestion } from './layoutData';
import { cn } from '@/lib/utils';
import { getIcon } from './IconMap';

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
  onDismiss: (id: string) => void;
  onApply?: (id: string) => void;
}

const typeStyles = {
  critical:    'border-red-500/20 bg-red-500/[0.03] text-red-400 shadow-red-500/5',
  warning:     'border-amber-500/20 bg-amber-500/[0.03] text-amber-400 shadow-amber-500/5',
  opportunity: 'border-emerald-500/20 bg-emerald-500/[0.03] text-emerald-400 shadow-emerald-500/5',
};

const accentColors = {
  critical:    'bg-red-500',
  warning:     'bg-amber-500',
  opportunity: 'bg-emerald-500',
};

const iconPillStyles = {
  critical:    'bg-red-500/20 text-red-400',
  warning:     'bg-amber-500/20 text-amber-400',
  opportunity: 'bg-emerald-500/20 text-emerald-400',
};

export const SuggestionsPanel: React.FC<SuggestionsPanelProps> = ({
  suggestions,
  onDismiss,
  onApply,
}) => {
  return (
    <aside className="w-[340px] h-full bg-[#111111] border-l border-white/5 flex flex-col shrink-0">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <Sparkles className="text-indigo-400" size={16} />
          </div>
          <div>
            <h2 className="text-[13px] font-black text-white uppercase tracking-wider">AI Optimizer</h2>
            <p className="text-[10px] text-zinc-500 font-medium">Real-time Layout Logic</p>
          </div>
        </div>
        
        {suggestions.length > 0 && (
          <div className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-black tabular-nums border border-white/5">
            {suggestions.length}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {suggestions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full py-12 text-center"
            >
              <div className="p-5 rounded-full bg-emerald-500/10 mb-5 relative">
                <CheckCircle className="text-emerald-500" size={32} />
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-tight">System Optimized</h3>
              <p className="text-[10px] text-zinc-500 mt-2 uppercase tracking-[0.2em] leading-relaxed max-w-[180px]">
                Current layout matches all efficiency protocols.
              </p>
            </motion.div>
          ) : (
            suggestions.map((sug) => {
              const Icon = getIcon(sug.icon);

              return (
                <motion.div
                  key={sug.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95, x: -20 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className={cn(
                    'p-5 rounded-2xl border relative group transition-all duration-300',
                    'hover:shadow-2xl hover:shadow-black/60 hover:bg-[#1A1A1A]',
                    typeStyles[sug.type]
                  )}
                >
                  {/* Category Accent Bar */}
                  <div className={cn('absolute left-0 top-6 bottom-6 w-1 rounded-r-full', accentColors[sug.type])} />

                  <button
                    onClick={() => onDismiss(sug.id)}
                    className="absolute top-4 right-4 text-zinc-700 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>

                  <div className="flex items-start gap-3 pl-2">
                    <div className={cn('p-2 rounded-xl shrink-0 mt-0.5 shadow-inner', iconPillStyles[sug.type])}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-bold text-white leading-tight pr-4">
                        {sug.title}
                      </h3>
                      <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">
                        {sug.description}
                      </p>
                    </div>
                  </div>

                  {/* Impact Metrics HUD */}
                  <div className="grid grid-cols-2 gap-2 mt-5 pl-2">
                    {sug.revenueImpact && (
                      <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-2.5 flex flex-col">
                        <span className="text-[9px] text-emerald-500/60 font-black uppercase tracking-tighter decoration-dotted">Rev. Lift</span>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-black text-emerald-400">+{sug.revenueImpact}%</span>
                          <ArrowUpRight size={10} className="text-emerald-500" />
                        </div>
                      </div>
                    )}
                    {sug.efficiencyImpact && (
                      <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-2.5 flex flex-col">
                        <span className="text-[9px] text-indigo-500/60 font-black uppercase tracking-tighter">Flow Eff.</span>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-black text-indigo-400">+{sug.efficiencyImpact}%</span>
                          <ArrowUpRight size={10} className="text-indigo-500" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="mt-4 pt-4 border-t border-white/5 pl-2 flex items-center justify-between">
                    <button 
                      onClick={() => onApply?.(sug.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] text-white font-bold transition-all group-hover:bg-indigo-600 group-hover:border-indigo-400 group-hover:text-white"
                    >
                      <MousePointerClick size={12} />
                      Apply Optimization
                    </button>
                    <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest group-hover:text-zinc-500 transition-colors">
                      Fix #{sug.id.split('-')[1]}
                    </span>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-[#0E0E0E] border-t border-white/5">
        <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 border border-white/5 rounded-xl text-zinc-400 text-[11px] font-bold transition-colors uppercase tracking-widest">
          View Full Report 
        </button>
      </div>
    </aside>
  );
};

