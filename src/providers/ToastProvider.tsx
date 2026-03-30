"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto hide after 5 seconds
    setTimeout(() => removeToast(id), 5000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastsContainer toasts={toasts} onHide={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToasts = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToasts must be used within a ToastProvider");
  }
  return context;
};

const ToastsContainer = ({ toasts, onHide }: { toasts: Toast[]; onHide: (id: string) => void }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none w-full max-w-sm">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="pointer-events-auto"
          >
            <ToastItem toast={toast} onHide={() => onHide(toast.id)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem = ({ toast, onHide }: { toast: Toast; onHide: () => void }) => {
  const icons: Record<ToastType, React.ReactNode> = {
    success: <CheckCircle className="text-emerald-500" size={20} />,
    error: <AlertCircle className="text-rose-500" size={20} />,
    info: <Info className="text-indigo-500" size={20} />,
    warning: <AlertTriangle className="text-amber-500" size={20} />,
  };

  const borders: Record<ToastType, string> = {
    success: "border-emerald-500/20 bg-emerald-500/5",
    error: "border-rose-500/20 bg-rose-500/5",
    info: "border-indigo-500/20 bg-indigo-500/5",
    warning: "border-amber-500/20 bg-amber-500/5",
  };

  return (
    <div className={cn(
      "p-4 rounded-2xl border backdrop-blur-md shadow-2xl flex items-center gap-4 group",
      borders[toast.type],
    )}>
      <div className="shrink-0">{icons[toast.type]}</div>
      <p className="text-sm font-semibold text-white flex-1 leading-tight">{toast.message}</p>
      <button 
        onClick={onHide}
        className="p-1 hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <X size={16} />
      </button>
    </div>
  );
};
