"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Hook to track window scroll position
 * @returns { scrollY: number, isScrolled: boolean }
 */
export const useScroll = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setScrollY(currentScrollY);
    setIsScrolled(currentScrollY > 50);
  }, []);

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 50);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(handle);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return { scrollY, isScrolled };
};
