'use client';

import React, { memo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomerDot, CELL_SIZE } from './layoutData';

interface SimulationLayerProps {
  dots: CustomerDot[];
  isVisible: boolean;
}

const SimulationLayerComponent: React.FC<SimulationLayerProps> = ({ dots, isVisible }) => {
  // Store trail positions in state to avoid ref-during-render issues
  const [trails, setTrails] = useState<Record<string, { x: number; y: number }[]>>({});

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const handle = requestAnimationFrame(() => {
      setTrails((prev) => {
        const next: Record<string, { x: number; y: number }[]> = {};
        dots.forEach((dot) => {
          const currentTrail = prev[dot.id] || [];
          // Keep slightly longer trails for better flow visual (5 segments)
          const newTrail = [{ x: dot.x, y: dot.y }, ...currentTrail].slice(0, 5);
          next[dot.id] = newTrail;
        });
        return next;
      });
    });
    return () => cancelAnimationFrame(handle);
  }, [dots, isVisible]);

  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {/* Trail Layer */}
            {dots.map((dot) => {
              const trail = trails[dot.id] || [];
              return trail.map((pos, idx) => {
                if (idx === 0) return null; // Skip main dot position
                return (
                  <div
                    key={`${dot.id}-trail-${idx}`}
                    className="absolute rounded-full bg-indigo-400/40 blur-[1px] will-change-transform"
                    style={{
                      width: 8 - idx,
                      height: 8 - idx,
                      left: pos.x * CELL_SIZE + CELL_SIZE / 2,
                      top: pos.y * CELL_SIZE + CELL_SIZE / 2,
                      opacity: 0.6 / (idx + 1),
                      transform: 'translate(-50%, -50%)',
                      transition: 'all 0.15s linear',
                    }}
                  />
                );
              });
            })}

            {/* Customer Dot Layer */}
            {dots.map((dot) => (
              <motion.div
                key={dot.id}
                animate={{ 
                  x: dot.x * CELL_SIZE + CELL_SIZE / 2, 
                  y: dot.y * CELL_SIZE + CELL_SIZE / 2 
                }}
                transition={{ duration: 0.15, ease: 'linear' }}
                className="absolute w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-40"
                style={{
                  transform: 'translate(-50%, -50%)',
                  willChange: 'transform',
                }}
              >
                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20 scale-150" />
              </motion.div>
            ))}

            {/* Live Counter HUD */}
            <div className="absolute bottom-10 right-10 flex items-center gap-3 px-4 py-2 bg-zinc-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-40" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                  Live Simulation
                </span>
                <span className="text-[9px] text-zinc-500 font-medium">
                  {dots.length} Tracking Nodes
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SimulationLayer = memo(SimulationLayerComponent);

