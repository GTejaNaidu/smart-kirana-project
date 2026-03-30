"use client";

import { useState, useCallback } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastData {
  id: number;
  message: string;
  type: ToastType;
  duration?: number;
}

/**
 * Hook to manage a queue of toast notifications
 * @returns { toasts: Toast[], addToast: (message: string, type: ToastType) => void, removeToast: (id: number) => void }
 */
export const useToast = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = "info", duration = 3000) => {
    const id = Date.now();
    const newToast: ToastData = { id, message, type, duration };
    
    setToasts((prev) => [...prev, newToast]);

    // Handle auto-dismiss is usually done in the Toast component, 
    // but the hook provides the remove function.
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return { toasts, addToast, removeToast };
};
