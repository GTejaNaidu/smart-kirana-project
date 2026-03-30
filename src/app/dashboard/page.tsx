'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  Bell,
  Settings,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import Sidebar from '@/components/layout/Sidebar';
import KPICard from '@/components/ui/KPICard';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { inventoryItems, revenueChartData } from '@/lib/data';
import { cn, formatCurrency } from '@/lib/utils';

// Dynamic imports for Recharts to improve performance
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const LineChart = dynamic(() => import('recharts').then(mod => mod.LineChart), { ssr: false });
const Line = dynamic(() => import('recharts').then(mod => mod.Line), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });

// KPI data
const kpiData = [
  { 
    icon: DollarSign, 
    label: 'Monthly Revenue',
    value: '₹2,45,800',
    change: '+18.2%',
    positive: true,
    color: 'indigo' as const
  },
  { 
    icon: ShoppingBag, 
    label: 'Orders Today',
    value: '142',
    change: '+8.1%',
    positive: true,
    color: 'violet' as const
  },
  { 
    icon: Package, 
    label: 'Active Products',
    value: '89',
    change: '-2.4%',
    positive: false,
    color: 'blue' as const
  },
  { 
    icon: Users, 
    label: 'New Customers',
    value: '23',
    change: '+12.5%',
    positive: true,
    color: 'green' as const
  },
];

// Category data
const categoryData = [
  { name: 'Grains & Pulses', percent: 38 },
  { name: 'Dairy Products', percent: 24 },
  { name: 'Snacks', percent: 18 },
  { name: 'Beverages', percent: 12 },
  { name: 'Personal Care', percent: 8 },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Map revenue data to use 'day' key for chart
  const revenueData = revenueChartData.map((item) => ({
    day: new Date(item.date).getDate().toString(),
    revenue: item.revenue
  }));

  // Map inventory data (use title as name)
  const inventoryData = inventoryItems.map(item => ({
    name: item.title,
    sku: item.sku,
    stock: item.stock,
    status: item.status
  }));

  return (
    <div className="min-h-screen bg-background text-foreground flex lg:pl-64">
      
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className="flex-1 flex flex-col min-h-screen">
        
        {/* Top bar */}
        <header className="h-16 border-b border-border px-6 flex items-center gap-4 sticky top-0 z-20 bg-background/80 backdrop-blur-md">
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-gray-400 transition-colors"
          >
            <Menu size={20} />
          </button>
          
          {/* Page title */}
          <div>
            <h1 className="text-base font-semibold text-white">
              Dashboard Overview
            </h1>
            <p className="text-xs text-gray-500">
              Welcome back, TejaNaidu 👋
            </p>
          </div>
          
          {/* Right actions */}
          <div className="ml-auto flex items-center gap-3">
            <button 
              aria-label="View notifications"
              className="p-2 rounded-xl hover:bg-white/10 text-gray-400 relative transition-colors group"
            >
              <Bell size={18} className="group-hover:text-white transition-colors" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-background" />
            </button>
            <button 
              aria-label="Open settings"
              className="p-2 rounded-xl hover:bg-white/10 text-gray-400 transition-colors group"
            >
              <Settings size={18} className="group-hover:text-white transition-colors" />
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto space-y-6"
          >

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {kpiData.map((kpi, i) => (
                <KPICard key={i} {...kpi} />
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Revenue chart (2/3 width) */}
              <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/5 transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Revenue Overview
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Last 30 days
                    </p>
                  </div>
                  <Badge variant="success" dot={true}>
                    +18.2%
                  </Badge>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={revenueData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="rgba(255,255,255,0.05)" 
                      vertical={false} 
                    />
                    <XAxis 
                      dataKey="day" 
                      stroke="rgba(255,255,255,0.2)"
                      tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                      tickLine={false}
                      axisLine={false}
                      interval={4} 
                    />
                    <YAxis 
                      stroke="rgba(255,255,255,0.2)"
                      tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={v => `₹${v/1000}k`} 
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#18181B',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#fff' }}
                      formatter={(v: unknown) => [formatCurrency(Number(v)), 'Revenue']}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="url(#revenueGradient)"
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{ r: 4, fill: '#6366F1', stroke: '#fff', strokeWidth: 1 }}
                      animationBegin={0}
                      animationDuration={1200} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Top categories (1/3 width) */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/5 transition-colors">
                <h2 className="text-sm font-semibold mb-6 text-white">
                  Top Categories
                </h2>
                <div className="space-y-4">
                  {categoryData.map((cat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-gray-300 font-medium">
                          {cat.name}
                        </span>
                        <span className="text-gray-400">
                          {cat.percent}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${cat.percent}%` }}
                          transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500 shadow-[0_0_8px_rgba(99,102,241,0.3)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Inventory table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Inventory Status
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {inventoryData.length} products tracked
                  </p>
                </div>
                <Button variant="primary" size="sm" className="gap-2">
                  <Plus size={16} />
                  Add Product
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5">
                      {['Product', 'SKU', 'Stock', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-widest px-6 py-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryData.map((item, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors group">
                        <td className="px-6 py-4 text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                          {item.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400 font-mono tracking-tighter">
                          {item.sku}
                        </td>
                        <td className="px-6 py-4 text-sm text-white font-medium">
                          {item.stock} units
                        </td>
                        <td className="px-6 py-4">
                          <span className="flex items-center gap-2 text-xs font-semibold">
                            <span className={cn(
                              "w-1.5 h-1.5 rounded-full ring-2 ring-offset-1 ring-offset-background",
                              item.status === 'In Stock' ? 'bg-green-400 ring-green-400/20' : 
                              item.status === 'Low Stock' ? 'bg-yellow-400 ring-yellow-400/20' : 
                              'bg-red-400 ring-red-400/20'
                            )} />
                            <span className={cn(
                              "uppercase tracking-wider",
                              item.status === 'In Stock' ? 'text-green-400' : 
                              item.status === 'Low Stock' ? 'text-yellow-400' : 
                              'text-red-400'
                            )}>
                              {item.status}
                            </span>
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <button 
                              aria-label="Edit"
                              className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all transform hover:scale-110"
                            >
                              <Pencil size={14} />
                            </button>
                            <button 
                              aria-label="Delete"
                              className="p-2 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all transform hover:scale-110"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </motion.div>
        </main>
      </div>
    </div>
  );
}
