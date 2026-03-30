'use client';

import React, { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import LayoutCanvas from "@/components/layout-intelligence/LayoutCanvas";

export default function LayoutIntelligencePage() {
  const [isMounted, setIsMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  React.useEffect(() => {
    const handle = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground flex lg:pl-64">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navigation / Toolbar */}
        <header className="h-20 shrink-0 border-b border-white/10 px-8 flex items-center justify-between bg-zinc-950/50 backdrop-blur-md z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-gray-400 transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight">Layout Intelligence</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Live Optimization Active</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 overflow-hidden relative">
          {isMounted ? <LayoutCanvas /> : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-zinc-950">
              <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
              <span className="text-xs font-bold text-zinc-700 uppercase tracking-widest">Initialising Engine...</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
