import { useState, useRef, useEffect, useCallback } from 'react';
import { LayoutItem, CustomerDot, GRID_COLS, GRID_ROWS } from './layoutData';

// ---------------------------------------------------------------------------
// Pure utility — no closure over state/refs, safe to call from anywhere
// ---------------------------------------------------------------------------
const getRandomInRange = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

function generatePath(items: LayoutItem[]): { x: number; y: number }[] {
  const entrance = items.find((i) => i.type === 'entrance');
  const billing   = items.find((i) => i.type === 'billing');
  const exit      = items.find((i) => i.type === 'exit');
  const demandItems = items.filter(
    (i) => i.demand === 'high' || i.demand === 'medium'
  );

  if (!entrance || !billing || !exit) return [];

  const path: { x: number; y: number }[] = [];

  // 1. Start at entrance
  path.push({ x: entrance.x, y: entrance.y });

  // 2. Visit up to 2 high/medium-demand items in random order
  const targets = [...demandItems]
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  for (const target of targets) {
    const targetX = target.x + Math.floor(Math.random() * target.w);
    const targetY = target.y + Math.floor(Math.random() * target.h);
    path.push({
      x: Math.max(0, Math.min(GRID_COLS - 1, targetX + Math.round(getRandomInRange(-1, 1)))),
      y: Math.max(0, Math.min(GRID_ROWS - 1, targetY + Math.round(getRandomInRange(-1, 1)))),
    });
  }

  // 3. Billing
  path.push({
    x: billing.x + Math.floor(Math.random() * billing.w),
    y: billing.y + Math.floor(Math.random() * billing.h),
  });

  // 4. Exit
  path.push({ x: exit.x, y: exit.y });

  return path;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export const useSimulation = (items: LayoutItem[]) => {
  const [dots, setDots]       = useState<CustomerDot[]>([]);
  const [heatmap, setHeatmap] = useState<number[][]>(() => 
    Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(0))
  );
  const [isActive, setIsActive] = useState(false);

  // `number | null` matches window.setInterval's return type in browser envs
  const intervalRef = useRef<number | null>(null);

  // Keep a ref to the latest `items` so the interval tick never closes over a
  // stale copy — without adding `items` to the effect's dependency array
  const itemsRef = useRef<LayoutItem[]>(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Stable helper: clear any existing interval and null the ref
  const clearCurrentInterval = useCallback((): void => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback((): void => {
    const entrance = itemsRef.current.find((i) => i.type === 'entrance');
    if (!entrance) return;

    // Reset heatmap on start
    setHeatmap(Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(0)));

    const initialDots: CustomerDot[] = Array.from({ length: 15 }, (_, i) => ({
      id: `dot-${i}-${Date.now()}`,
      x: entrance.x,
      y: entrance.y,
      path: generatePath(itemsRef.current),
      pathIndex: 0,
      speed: getRandomInRange(0.8, 1.2),
    }));

    setDots(initialDots);
    setIsActive(true);
  }, []); // itemsRef is a stable ref — no dep needed

  const stop = useCallback((): void => {
    clearCurrentInterval();
    setIsActive(false);
    setDots([]);
  }, [clearCurrentInterval]);

  useEffect(() => {
    // Always clear any previous interval first — prevents double-running
    // if deps (isActive) flip rapidly before the previous cleanup fires
    clearCurrentInterval();

    if (!isActive) return;

    intervalRef.current = window.setInterval(() => {
      setDots((prevDots) => {
        const nextDots = prevDots.map((dot): CustomerDot => {
          const nextIndex = dot.pathIndex + 1;

          if (nextIndex >= dot.path.length) {
            // Dot completed its path — respawn at entrance with a fresh route
            const entrance = itemsRef.current.find((i) => i.type === 'entrance');
            return {
              ...dot,
              x: entrance?.x ?? 0,
              y: entrance?.y ?? 0,
              path: generatePath(itemsRef.current),
              pathIndex: 0,
            };
          }

          const nextPos = dot.path[nextIndex];
          return { ...dot, x: nextPos.x, y: nextPos.y, pathIndex: nextIndex };
        });

        // Update heatmap frequency map
        setHeatmap((prevHeat) => {
          const nextHeat = prevHeat.map(row => [...row]);
          nextDots.forEach(dot => {
            const rx = Math.floor(dot.x);
            const ry = Math.floor(dot.y);
            if (ry >= 0 && ry < GRID_ROWS && rx >= 0 && rx < GRID_COLS) {
              nextHeat[ry][rx] += 1;
            }
          });
          return nextHeat;
        });

        return nextDots;
      });
    }, 150);

    // Cleanup: runs before the next effect and on unmount
    return () => {
      clearCurrentInterval();
    };
  }, [isActive, clearCurrentInterval]); // `items` intentionally omitted — read via itemsRef

  return { dots, heatmap, isActive, start, stop };
};


