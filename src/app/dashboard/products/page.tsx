'use client';

import React, { useState } from "react";
import { Menu, PackageOpen } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";

export default function ProductsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-background min-h-screen text-foreground flex lg:pl-64">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navigation / Toolbar */}
        <header className="h-16 shrink-0 border-b border-white/10 px-6 flex items-center justify-between bg-background/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-gray-400 transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold tracking-tight text-white">Products Management</h1>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white/[0.02]">
          <div className="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl flex items-center justify-center text-indigo-400 mb-6 drop-shadow-xl">
             <PackageOpen size={36} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Coming Soon</h2>
          <p className="text-gray-400 max-w-sm mx-auto">
            The Products Management module is currently under development. Here you will be able to manage all your SKUs and stock rules.
          </p>
        </div>
      </main>
    </div>
  );
}
