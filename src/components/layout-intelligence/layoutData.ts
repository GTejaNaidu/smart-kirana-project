import type { IconName } from './IconMap';

export type ItemType = 
  'shelf' | 'billing' | 'product' | 
  'entrance' | 'exit' | 'aisle' | 'impulse';

export type LayoutItem = {
  id: string;
  type: ItemType;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  icon: IconName;
  demand: 'high' | 'medium' | 'low';
  isFixed?: boolean;
};

export type StoreLayout = {
  items: LayoutItem[];
};

export type CustomerDot = {
  id: string;
  x: number;
  y: number;
  path: { x: number; y: number }[];
  pathIndex: number;
  speed: number;
};

export type Suggestion = {
  id: string;
  type: 'warning' | 'opportunity' | 'critical';
  title: string;
  description: string;
  impact: string;
  revenueImpact?: number;
  efficiencyImpact?: number;
  icon: IconName;
  dismissed: boolean;
};

export type ImpactData = {
  efficiency: number;
  revenueLift: number;
  uxScore: number;
};

export const GRID_COLS = 12;
export const GRID_ROWS = 8;
export const CELL_SIZE = 64;

export const initialLayout: StoreLayout = {
  items: [
    {
      id: 'ent-1',
      type: 'entrance',
      label: 'Entrance',
      x: 0,
      y: 3,
      w: 1,
      h: 2,
      color: 'bg-emerald-500/20 border-emerald-500',
      icon: 'DoorOpen',
      demand: 'high',
      isFixed: true,
    },
    {
      id: 'ext-1',
      type: 'exit',
      label: 'Exit',
      x: 11,
      y: 3,
      w: 1,
      h: 2,
      color: 'bg-rose-500/20 border-rose-500',
      icon: 'DoorClosed',
      demand: 'low',
      isFixed: true,
    },
    {
      id: 'bill-1',
      type: 'billing',
      label: 'Billing Counter',
      x: 9,
      y: 1,
      w: 2,
      h: 2,
      color: 'bg-blue-500/20 border-blue-500',
      icon: 'CreditCard',
      demand: 'high',
    },
    {
      id: 'shelf-1',
      type: 'shelf',
      label: 'Dairy Shelf',
      x: 2,
      y: 1,
      w: 2,
      h: 1,
      color: 'bg-indigo-500/20 border-indigo-500',
      icon: 'BookOpen',
      demand: 'high',
    },
    {
      id: 'shelf-2',
      type: 'shelf',
      label: 'Grains Shelf',
      x: 2,
      y: 5,
      w: 3,
      h: 1,
      color: 'bg-indigo-500/20 border-indigo-500',
      icon: 'BookOpen',
      demand: 'medium',
    },
    {
      id: 'shelf-3',
      type: 'shelf',
      label: 'Spices Shelf',
      x: 6,
      y: 1,
      w: 2,
      h: 1,
      color: 'bg-indigo-500/20 border-indigo-500',
      icon: 'BookOpen',
      demand: 'high',
    },
    {
      id: 'shelf-4',
      type: 'shelf',
      label: 'Snacks Shelf',
      x: 6,
      y: 5,
      w: 1,
      h: 2,
      color: 'bg-indigo-500/20 border-indigo-500',
      icon: 'BookOpen',
      demand: 'medium',
    },
    {
      id: 'prod-1',
      type: 'product',
      label: 'New Arrival Display',
      x: 1,
      y: 1,
      w: 1,
      h: 1,
      color: 'bg-amber-500/20 border-amber-500',
      icon: 'Package',
      demand: 'medium',
    },
    {
      id: 'prod-2',
      type: 'product',
      label: 'Discount Bin',
      x: 5,
      y: 3,
      w: 1,
      h: 1,
      color: 'bg-amber-500/20 border-amber-500',
      icon: 'Package',
      demand: 'medium',
    },
    {
      id: 'prod-3',
      type: 'product',
      label: 'Seasonal Fruit',
      x: 8,
      y: 1,
      w: 1,
      h: 1,
      color: 'bg-amber-500/20 border-amber-500',
      icon: 'Package',
      demand: 'high',
    },
    {
      id: 'imp-1',
      type: 'impulse',
      label: 'Impulse Rack',
      x: 8,
      y: 5,
      w: 1,
      h: 1,
      color: 'bg-violet-500/20 border-violet-500',
      icon: 'Zap',
      demand: 'high',
    },
    {
      id: 'aisle-1',
      type: 'aisle',
      label: 'Main Aisle',
      x: 4,
      y: 0,
      w: 1,
      h: 8,
      color: 'bg-slate-500/10 border-slate-500/30',
      icon: 'ArrowRight',
      demand: 'low',
    },
  ]
};

export const initialSuggestions: Suggestion[] = [
  {
    id: 'sug-1',
    type: 'critical',
    title: 'Billing Bottleneck',
    description: 'Billing counter is too close to the entrance, causing customer congestion.',
    impact: '+12% Flow Efficiency',
    revenueImpact: 5,
    efficiencyImpact: 12,
    icon: 'AlertCircle',
    dismissed: false,
  },
  {
    id: 'sug-2',
    type: 'opportunity',
    title: 'Upsell Placement',
    description: 'Move impulse items closer to the billing counter to increase last-minute purchases.',
    impact: '+8% Avg Order Value',
    revenueImpact: 8,
    efficiencyImpact: 3,
    icon: 'TrendingUp',
    dismissed: false,
  },
  {
    id: 'sug-3',
    type: 'warning',
    title: 'High Demand Clustering',
    description: 'High demand items (Dairy, Seasonal) are clustered near the entrance, bypassing the rest of the store.',
    impact: '+15% Store Exposure',
    revenueImpact: 10,
    efficiencyImpact: 15,
    icon: 'Layout',
    dismissed: false,
  },
  {
    id: 'sug-4',
    type: 'warning',
    title: 'Flow Obstruction',
    description: 'Main Aisle is currently blocking the shortest path between high-demand sections.',
    impact: '+5% Visit Duration',
    revenueImpact: 2,
    efficiencyImpact: 5,
    icon: 'Move',
    dismissed: false,
  },
  {
    id: 'sug-5',
    type: 'opportunity',
    title: 'Seasonal Optimization',
    description: 'Create a focused display for upcoming festival essentials near the central cross-section.',
    impact: '+20% Category Sales',
    revenueImpact: 20,
    efficiencyImpact: 2,
    icon: 'Sparkles',
    dismissed: false,
  },
];

export const initialImpact: ImpactData = {
  efficiency: 74,
  revenueLift: 8400,
  uxScore: 82,
};

export const toolboxItems = [
  { category: 'Storage', items: [{ id: 't1', type: 'shelf', name: 'Shelf', icon: 'BookOpen', w: 2, h: 1 }] },
  { category: 'Commerce', items: [{ id: 't2', type: 'billing', name: 'Billing Counter', icon: 'CreditCard', w: 2, h: 2 }] },
  { category: 'Display', items: [{ id: 't3', type: 'product', name: 'Product Block', icon: 'Package', w: 1, h: 1 }] },
  { category: 'Growth', items: [{ id: 't4', type: 'impulse', name: 'Impulse Rack', icon: 'Zap', w: 1, h: 1 }] },
];

export const generateDots = (count: number): CustomerDot[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `dot-${i}`,
    x: Math.random() * GRID_COLS,
    y: Math.random() * GRID_ROWS,
    path: [],
    pathIndex: 0,
    speed: 0.1 + Math.random() * 0.2
  }));
};
