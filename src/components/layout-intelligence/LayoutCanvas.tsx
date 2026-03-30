'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Maximize2, 
  Minimize2, 
  MousePointer2, 
  Grid3X3, 
  Play,
  Pause,
  Flame,
  ChevronLeft,
  Trash2,
  Move
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { StoreLayout, Suggestion, ImpactData } from './layoutData';
import { Toolbox } from './Toolbox';
import { GridLayer } from './GridLayer';
import { SimulationLayer } from './SimulationLayer';
import { HeatmapOverlay } from './HeatmapOverlay';
import { SuggestionsPanel } from './SuggestionsPanel';
import { ImpactStats } from './ImpactStats';
import { useSimulation } from './useSimulation';

export default function LayoutCanvas() {
  const [layout, setLayout] = useState<StoreLayout | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [impactData, setImpactData] = useState<ImpactData | null>(null);
  
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load initial data
  useEffect(() => {
    import('./layoutData').then((data) => {
      setLayout(data.initialLayout);
      setSuggestions(data.initialSuggestions);
      setImpactData(data.initialImpact);
    });
  }, []);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedId || !layout) return;

      const items = [...layout.items];
      const index = items.findIndex((i) => i.id === selectedId);
      if (index === -1) return;

      const item = { ...items[index] }; // Clone to mutate local copy

      switch (e.key) {
        case 'Delete':
        case 'Backspace':
          setLayout({ ...layout, items: items.filter((i) => i.id !== selectedId) });
          setSelectedId(null);
          break;
        case 'ArrowLeft':
          if (item.x > 0) item.x -= 1;
          items[index] = item;
          setLayout({ ...layout, items });
          break;
        case 'ArrowRight':
          if (item.x + item.w < 12) item.x += 1;
          items[index] = item;
          setLayout({ ...layout, items });
          break;
        case 'ArrowUp':
          if (item.y > 0) item.y -= 1;
          items[index] = item;
          setLayout({ ...layout, items });
          break;
        case 'ArrowDown':
          if (item.y + item.h < 8) item.y += 1;
          items[index] = item;
          setLayout({ ...layout, items });
          break;
        case 'Escape':
          setSelectedId(null);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, layout]);

  // Use the advanced simulation engine
  const { dots, heatmap, isActive, start, stop } = useSimulation(layout?.items || []);

  const handleToggleSimulation = useCallback(() => {
    if (isActive) stop();
    else start();
  }, [isActive, start, stop]);

  const handleZoom = (delta: number) => {
    setZoom((prev: number) => Math.min(Math.max(prev + delta, 0.5), 2));
  };

  const handleDismissSuggestion = (id: string) => {
    setSuggestions((prev: Suggestion[]) => prev.filter((s: Suggestion) => s.id !== id));
  };

  const handleApplySuggestion = (id: string) => {
    if (!layout) return;
    const sug = suggestions.find(s => s.id === id);
    if (!sug) return;

    if (impactData) {
      setImpactData(prev => prev ? {
        efficiency: Math.min(100, prev.efficiency + (sug.efficiencyImpact || 0)),
        revenueLift: prev.revenueLift + ((sug.revenueImpact || 0) * 1250),
        uxScore: Math.min(100, prev.uxScore + Math.floor((sug.efficiencyImpact || 0) / 2))
      } : null);
    }
    
    // Auto-move layout items to demonstrate the AI fix
    const newItems = [...layout.items];
    if (id === 'sug-1') {
      // Billing bottleneck - move billing further away
      const billIndex = newItems.findIndex(i => i.id === 'bill-1');
      if (billIndex !== -1) newItems[billIndex] = { ...newItems[billIndex], x: 9, y: 5 };
    } else if (id === 'sug-2') {
      // Upsell placement - move impulse rack
      const impIndex = newItems.findIndex(i => i.id === 'imp-1');
      if (impIndex !== -1) newItems[impIndex] = { ...newItems[impIndex], x: 8, y: 3 };
    } else if (id === 'sug-4') {
      // Flow Obstruction - Move main aisle
      const aisleIndex = newItems.findIndex(i => i.id === 'aisle-1');
      if (aisleIndex !== -1) newItems[aisleIndex] = { ...newItems[aisleIndex], x: 10 };
    }

    setLayout({ ...layout, items: newItems });
    
    // Remove the suggestion card and optionally restart simulation to show new flow
    handleDismissSuggestion(id);
  };

  const handleItemAdd = (item: Record<string, unknown>) => {
    console.log('Adding item:', item);
  };

  if (!layout || !impactData) return null;

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A] overflow-hidden font-sans select-none">
      {/* Top Stats Bar */}
      <ImpactStats data={impactData} />

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Left Toolbox - Collapsible on Mobile */}
        <div className={cn(
          "bg-[#111111] border-r border-white/5 shrink-0 z-30 transition-all duration-300",
          "lg:w-auto w-full lg:h-full h-auto overflow-x-auto lg:overflow-visible"
        )}>
          <Toolbox onAdd={handleItemAdd} />
        </div>

        {/* Main Canvas Area */}
        <div 
          className="flex-1 relative overflow-hidden bg-[#0A0A0A] group/canvas"
          onClick={() => setSelectedId(null)}
        >
          {/* Canvas Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e1e2e_1.5px,transparent_1px)] [background-size:64px_64px] opacity-20 pointer-events-none" />

          {/* Canvas Toolbar - Responsive Scaling */}
          <div className="absolute top-4 lg:top-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 lg:gap-3 p-2 bg-[#1A1A1A]/90 backdrop-blur-2xl shadow-2xl border border-white/10 rounded-[24px] max-w-[95vw] px-3">
            <div className="flex items-center gap-2 lg:gap-3 border-r border-white/10 pr-3 lg:pr-4">
              <button 
                onClick={handleToggleSimulation}
                className={cn(
                  "px-5 lg:px-6 py-2.5 lg:py-3 rounded-full transition-all duration-500 flex items-center gap-2.5 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.15em] relative shadow-lg group",
                  isActive 
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/30" 
                    : "bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] border border-indigo-400/30 hover:shadow-[0_0_35px_rgba(79,70,229,0.7)]"
                )}
              >
                {isActive ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                <span className="hidden sm:inline">{isActive ? "Stop" : "Start"}</span>
                
                {/* Glossy Overlay */}
                {!isActive && (
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-full pointer-events-none" />
                )}
              </button>
              
              <button 
                onClick={(e) => { e.stopPropagation(); setShowHeatmap(!showHeatmap); }}
                className={cn(
                  "p-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 text-[10px] lg:text-[11px] font-bold uppercase tracking-wider",
                  showHeatmap 
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]" 
                    : "text-zinc-500 hover:text-white"
                )}
              >
                <Flame size={14} className={cn(showHeatmap && "fill-current")} />
                <span className="hidden md:inline">Heatmap</span>
              </button>
            </div>
            
            <div className="flex items-center gap-2 px-1">

              <button 
                className={cn("p-2 lg:p-2.5 rounded-xl transition-colors", !isDragging ? "bg-white/10 text-white" : "text-zinc-500")}
                onClick={(e) => { e.stopPropagation(); setIsDragging(false); }}
              >
                <MousePointer2 size={16} />
              </button>
              <button 
                className={cn("p-2 lg:p-2.5 rounded-xl transition-colors", isDragging ? "bg-white/10 text-white" : "text-zinc-500")}
                onClick={(e) => { e.stopPropagation(); setIsDragging(true); }}
              >
                <Grid3X3 size={16} />
              </button>
            </div>
            
            <div className="w-px h-6 bg-white/10 mx-0.5 lg:mx-1" />
            
            <div className="flex items-center gap-0.5 lg:gap-1">
              <button onClick={(e) => { e.stopPropagation(); handleZoom(-0.1); }} className="p-2 rounded-xl text-zinc-500 hover:text-white transition-colors">
                <Minimize2 size={16} />
              </button>
              <div className="px-1 min-w-[35px] lg:min-w-[45px] text-center">
                <span className="text-[10px] font-black text-indigo-400 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
              </div>
              <button onClick={(e) => { e.stopPropagation(); handleZoom(0.1); }} className="p-2 rounded-xl text-zinc-500 hover:text-white transition-colors">
                <Maximize2 size={16} />
              </button>
            </div>

            {/* Mobile Sidebar Toggle */}
            <button 
              onClick={(e) => { e.stopPropagation(); setIsSidebarOpen(!isSidebarOpen); }}
              className="lg:hidden ml-1 p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20"
            >
              <ChevronLeft className={cn("transition-transform", isSidebarOpen && "rotate-180")} size={16} />
            </button>
          </div>

          {/* Canvas Viewport */}
          <div className="w-full h-full flex items-center justify-center p-4 lg:p-12 overflow-hidden bg-[#0A0A0A]">
            <div 
              className="relative bg-[#111111]/40 rounded-[2rem] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.4)] transition-transform duration-500 ease-in-out cursor-grab active:cursor-grabbing shrink-0"
              style={{ 
                transform: `scale(${zoom})`,
                width: 768,  // 12 cols * 64px
                height: 512, // 8 rows * 64px
                transformOrigin: 'center center',
                willChange: 'transform'
              }}
            >
              <GridLayer 
                items={layout.items} 
                selectedId={selectedId} 
                onSelect={(id: string | null) => setSelectedId(id)} 
              />
              <HeatmapOverlay heatmap={heatmap} isVisible={showHeatmap} />
              <SimulationLayer dots={dots} isVisible={isActive} />
            </div>
          </div>

          {/* Selection HUD - Desktop Only helper */}
          {selectedId && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-6 px-6 py-3 bg-indigo-600/90 backdrop-blur-xl rounded-2xl border border-indigo-400/30 text-white shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center gap-3 border-r border-white/20 pr-6">
                <div className="p-2 rounded-lg bg-white/20">
                  <Move size={14} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest">Use Arrow Keys to Nudge</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-rose-500/20 text-rose-200">
                  <Trash2 size={14} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest">Delete to Remove</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Suggestions Dashboard - Responsive Overlay */}
        <div className={cn(
          "bg-[#111111] border-l border-white/5 transition-all duration-500 ease-in-out shrink-0",
          "lg:relative fixed inset-y-0 right-0 z-50 shadow-2xl lg:shadow-none lg:w-auto w-[320px]",
          !isSidebarOpen && "lg:translate-x-0 translate-x-full lg:opacity-100 opacity-0 pointer-events-none lg:pointer-events-auto"
        )}>
          <SuggestionsPanel 
            suggestions={suggestions} 
            onDismiss={handleDismissSuggestion} 
            onApply={handleApplySuggestion}
          />
        </div>
      </div>
    </div>
  );
}




