'use client';

import React, { memo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CELL_SIZE, GRID_COLS, GRID_ROWS } from './layoutData';

interface HeatmapOverlayProps {
  heatmap: number[][];
  isVisible: boolean;
}

const HeatmapOverlayComponent: React.FC<HeatmapOverlayProps> = ({ heatmap, isVisible }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isVisible || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      
      // Find max intensity for normalization
      let maxVal = 0;
      heatmap.forEach(row => row.forEach(val => {
        if (val > maxVal) maxVal = val;
      }));

      if (maxVal === 0) return;

      // Draw heat points
      heatmap.forEach((row, y) => {
        row.forEach((val, x) => {
          if (val === 0) return;

          const intensity = val / maxVal;
          const centerX = x * CELL_SIZE + CELL_SIZE / 2;
          const centerY = y * CELL_SIZE + CELL_SIZE / 2;
          const radius = CELL_SIZE * 0.8;

          // Create radial gradient for smooth heat blob
          const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
          
          // Color Ramp: Blue (low) -> Yellow (mid) -> Red (high)
          const r = Math.floor(intensity * 255);
          const g = Math.floor((1 - Math.abs(intensity - 0.5) * 2) * 255);
          const b = Math.floor((1 - intensity) * 255);
          
          gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.4 * intensity + 0.1})`);
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    };

    const handle = requestAnimationFrame(render);
    return () => cancelAnimationFrame(handle);
  }, [heatmap, isVisible]);

  return (
    <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden z-25">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <canvas
              ref={canvasRef}
              width={GRID_COLS * CELL_SIZE}
              height={GRID_ROWS * CELL_SIZE}
              className="w-full h-full opacity-80 mix-blend-screen"
              style={{ filter: 'blur(12px) contrast(1.2)' }}
            />

            {/* Heatmap Legend Hud */}
            <div className="absolute top-6 right-6 p-4 bg-zinc-900/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3">
              <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em] opacity-60">
                Heat Density
              </span>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]" />
                  <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">High Traffic</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
                  <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">Moderate Flow</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
                  <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">Quiet Zone</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const HeatmapOverlay = memo(HeatmapOverlayComponent);

