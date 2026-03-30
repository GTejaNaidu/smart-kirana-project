"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

/**
 * Hook to animate a numeric value from start to end
 * @param from Initial value
 * @param to Target value
 * @param duration Duration in seconds
 * @returns MotionValue containing the animated number
 */
export const useCounter = (from: number, to: number, duration: number = 2) => {
  const count = useMotionValue(from);
  const rounded = useSpring(count, {
    stiffness: 50,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    count.set(to);
  }, [count, to, duration]);

  return rounded;
};
