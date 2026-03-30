'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Menu,
  Home,
  Search,
  Heart,
  User,
} from 'lucide-react';
import { getIcon } from './IconMap';
import { LayoutItem, GRID_COLS, GRID_ROWS, CELL_SIZE, ItemType } from './layoutData';
import { cn } from '@/lib/utils';

interface MobilePreviewProps {
  items: LayoutItem[];
  isVisible: boolean;
}

const SCALE = 0.35;

const itemTypeColors: Record<ItemType, string> = {
  shelf: 'bg-blue-500',
  billing: 'bg-violet-500',
  product: 'bg-green-500',
  impulse: 'bg-orange-500',
  entrance: 'bg-emerald-500',
  exit: 'bg-rose-500',
  aisle: 'bg-yellow-500',
};

export const MobilePreview: React.FC<MobilePreviewProps> = ({ items, isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 h-full z-40 flex items-center pr-12 pointer-events-none select-none"
        >
          <div className="flex flex-col items-center pointer-events-auto">
            {/* Phone Frame */}
            <div className="w-[280px] bg-zinc-900 rounded-[3rem] border-[6px] border-zinc-800 shadow-[0_40px_100px_rgba(0,0,0,0.6)] p-3 relative ring-1 ring-white/10">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-800 rounded-b-2xl z-20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-950 mr-2" />
                <div className="w-8 h-1 bg-zinc-950 rounded-full" />
              </div>

              {/* Screen Area */}
              <div 
                className="bg-black rounded-[2.2rem] overflow-hidden relative shadow-inner border border-zinc-800"
                style={{ height: GRID_ROWS * CELL_SIZE * SCALE + 40 }}
              >
                {/* App Content */}
                <div className="p-4 flex flex-col h-full">
                  <header className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center">
                      <ShoppingBag size={14} className="text-indigo-400" />
                    </div>
                    <div className="flex-1 px-3">
                      <div className="h-2 w-16 bg-zinc-800 rounded-full mb-1" />
                      <div className="h-1.5 w-8 bg-zinc-800/50 rounded-full" />
                    </div>
                    <Menu size={16} className="text-zinc-600" />
                  </header>

                  <div className="flex-1 relative overflow-hidden bg-zinc-950/50 border border-white/5 rounded-2xl">
                    {/* Scaled Layout Canvas */}
                    <div 
                      className="absolute top-0 left-0"
                      style={{ 
                        transform: `scale(${SCALE})`, 
                        transformOrigin: 'top left',
                        width: GRID_COLS * CELL_SIZE,
                        height: GRID_ROWS * CELL_SIZE,
                      }}
                    >
                      {items.map((item) => {
                        const Icon = getIcon(item.icon);
                        
                        return (
                          <div
                            key={item.id}
                            className={cn(
                              'absolute rounded-lg flex items-center justify-center p-1 border border-white/10',
                              itemTypeColors[item.type]
                            )}
                            style={{
                              left: item.x * CELL_SIZE,
                              top: item.y * CELL_SIZE,
                              width: item.w * CELL_SIZE,
                              height: item.h * CELL_SIZE,
                            }}
                          >
                            <Icon size={48} className="text-white fill-white/10" />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <footer className="mt-4 flex justify-around p-2 border-t border-white/5">
                    <Home size={14} className="text-indigo-500" />
                    <Search size={14} className="text-zinc-600" />
                    <Heart size={14} className="text-zinc-600" />
                    <User size={14} className="text-zinc-600" />
                  </footer>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-zinc-800 rounded-full" />
            </div>

            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em] mt-6 bg-zinc-900 px-4 py-1.5 rounded-full border border-white/5 shadow-lg">
              Mobile Interaction Preview
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
