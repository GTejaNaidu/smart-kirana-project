'use client';

import React, { useState, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';
import { getIcon } from './IconMap';
import { LayoutItem, ItemType } from './layoutData';
import { cn } from '@/lib/utils';

interface DraggableItemProps {
  item: LayoutItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
  cellSize: number;
}

// ---------------------------------------------------------------------------
// Style maps
// ---------------------------------------------------------------------------
const itemTypeStyles: Record<ItemType, string> = {
  shelf:    'bg-blue-500/20   border-blue-500/40   text-blue-300',
  billing:  'bg-violet-500/20 border-violet-500/40 text-violet-300',
  product:  'bg-green-500/20  border-green-500/40  text-green-300',
  impulse:  'bg-orange-500/20 border-orange-500/40 text-orange-300',
  entrance: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300',
  exit:     'bg-rose-500/20   border-rose-500/40   text-rose-300',
  aisle:    'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
};

/** Glow colour matches the item type for a contextual selected state. */
const selectedGlow: Record<ItemType, string> = {
  shelf:    'ring-2 ring-blue-400   shadow-[0_0_16px_rgba(96,165,250,0.5)]',
  billing:  'ring-2 ring-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.5)]',
  product:  'ring-2 ring-green-400  shadow-[0_0_16px_rgba(74,222,128,0.5)]',
  impulse:  'ring-2 ring-orange-400 shadow-[0_0_16px_rgba(251,146,60,0.5)]',
  entrance: 'ring-2 ring-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.5)]',
  exit:     'ring-2 ring-rose-400   shadow-[0_0_16px_rgba(251,113,133,0.5)]',
  aisle:    'ring-2 ring-yellow-400 shadow-[0_0_16px_rgba(250,204,21,0.5)]',
};

const demandColorMap: Record<LayoutItem['demand'], string> = {
  high:   'bg-emerald-500',
  medium: 'bg-amber-500',
  low:    'bg-slate-500',
};

// ---------------------------------------------------------------------------
// Framer Motion variants
// ---------------------------------------------------------------------------
const itemVariants: Variants = {
  idle:    { scale: 1,    opacity: 1,    zIndex: 10 },
  hover:   { scale: 1.05, opacity: 1,    zIndex: 20 },
  tap:     { scale: 0.97, opacity: 1,    zIndex: 20 },
  dragging:{ scale: 1.08, opacity: 0.75, zIndex: 50 },
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export const DraggableItem: React.FC<DraggableItemProps> = ({
  item,
  isSelected,
  onSelect,
  cellSize,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const iconSize = item.w === 1 && item.h === 1 ? 18 : 26;

  const handleDragStart = useCallback(
    (e: React.DragEvent<HTMLDivElement>): void => {
      if (item.isFixed) {
        e.preventDefault();
        return;
      }

      // Suppress the browser's default translucent ghost image
      const ghost = document.createElement('canvas');
      ghost.width = 1;
      ghost.height = 1;
      e.dataTransfer.setDragImage(ghost, 0, 0);

      e.dataTransfer.setData('itemId', item.id);
      e.dataTransfer.setData('offsetX', e.nativeEvent.offsetX.toString());
      e.dataTransfer.setData('offsetY', e.nativeEvent.offsetY.toString());
      e.dataTransfer.effectAllowed = 'move';

      setIsDragging(true);
    },
    [item.isFixed, item.id]
  );

  const handleDragEnd = useCallback((): void => {
    setIsDragging(false);
  }, []);

  const handleClick = useCallback((): void => {
    onSelect(item.id);
  }, [onSelect, item.id]);

  const animateState = isDragging ? 'dragging' : 'idle';

  return (
    <div
      draggable={!item.isFixed}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      // Apply grabbing to wrapper so cursor stays correct during fast drags
      className={cn(
        'absolute z-10',
        !item.isFixed && (isDragging ? 'cursor-grabbing' : 'cursor-grab')
      )}
      style={{
        left:   item.x * cellSize,
        top:    item.y * cellSize,
        width:  item.w * cellSize,
        height: item.h * cellSize,
      }}
    >
      <motion.div
        layoutId={item.id}
        variants={itemVariants}
        animate={animateState}
        whileHover={!item.isFixed && !isDragging ? 'hover' : undefined}
        whileTap={!item.isFixed ? 'tap' : undefined}
        transition={{
          // Layout animation (position change on drop)
          layout: { type: 'spring', stiffness: 300, damping: 28 },
          // Scale / opacity transitions
          scale:   { type: 'spring', stiffness: 400, damping: 25 },
          opacity: { duration: 0.15 },
        }}
        role="button"
        aria-grabbed={isDragging}
        aria-pressed={isSelected}
        aria-label={`${item.label} — ${item.type}${item.isFixed ? ' (fixed)' : ''}`}
        tabIndex={item.isFixed ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item.id);
          }
        }}
        className={cn(
          // Base
          'w-full h-full rounded-xl border-2 flex flex-col items-center justify-center overflow-hidden',
          item.w === 1 && item.h === 1 ? 'gap-0.5' : 'gap-1',
          item.w === 1 && item.h === 1 ? 'px-0.5 py-1' : 'p-2',
          'select-none backdrop-blur-sm',
          // Smooth CSS transitions for properties not handled by Framer Motion
          'transition-shadow duration-200',
          // Type colour
          itemTypeStyles[item.type],
          // Selection glow — contextual colour per type
          isSelected
            ? selectedGlow[item.type]
            : 'shadow-lg shadow-black/20',
          // Fixed items: muted, no pointer actions
          item.isFixed
            ? 'cursor-not-allowed opacity-60'
            : '',
          // Active drag: extra depth shadow
          isDragging
            ? 'shadow-2xl shadow-black/40'
            : '',
        )}
      >
        {/* Icon */}
        {React.createElement(getIcon(item.icon), {
          size: iconSize,
          className: "shrink-0 transition-transform duration-200",
          "aria-hidden": "true"
        })}

        {/* Label */}
        <span className={cn(
          "font-medium text-center leading-[1.1] break-words px-0.5",
          item.w === 1 && item.h === 1 ? "text-[6.5px]" : "text-[10px] md:text-xs"
        )}>
          {item.label}
        </span>

        {/* Demand indicator — for wider or taller items */}
        {(item.w > 1 || item.h > 1) && (
          <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
            <div
              className={cn(
                'w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.3)]',
                item.demand === 'high' ? 'animate-pulse' : '',
                demandColorMap[item.demand]
              )}
              aria-hidden="true"
            />
            {item.w > 1 && (
              <span className="text-[8px] uppercase tracking-wider opacity-60 font-bold">
                {item.demand}
              </span>
            )}
          </div>
        )}

        {/* Fixed lock badge */}
        {item.isFixed && (
          <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-[7px] leading-none" aria-hidden="true">🔒</span>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default DraggableItem;

