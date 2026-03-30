'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  BarChart2,
  Brain,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Package, label: 'Products', href: '/dashboard/products' },
  { icon: ShoppingBag, label: 'Orders', href: '/dashboard/orders' },
  { icon: BarChart2, label: 'Analytics', href: '/dashboard/analytics' },
  {
    icon: Brain,
    label: 'Layout Intelligence',
    href: '/dashboard/layout-intelligence',
    badge: 'New',
  },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

const SidebarContent = ({ onClose }: { onClose?: () => void }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = () => {
    // Simulate clearing session
    router.push('/');
  };

  return (
    <>
      {/* Top Section */}
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 group" onClick={onClose}>
          <div className="bg-linear-to-r from-indigo-500 to-violet-500 text-white font-bold rounded-xl px-2.5 py-1 text-sm shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            SK
          </div>
          <span className="font-semibold text-white tracking-tight">
            Smart Kirana
          </span>
        </Link>
      </div>

      {/* Nav Section */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 py-2.5 rounded-r-xl transition-all duration-200 text-sm font-medium relative group',
                isActive
                  ? 'bg-indigo-600/20 text-indigo-400 border-l-2 border-indigo-500 pl-[calc(1rem-2px)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 pl-4'
              )}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="bg-indigo-500/20 text-indigo-400 text-[10px] px-2 py-0.5 rounded-full ml-auto font-bold uppercase tracking-wider">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-400 to-violet-400 text-white text-xs font-semibold flex items-center justify-center shadow-lg">
            TN
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">TejaNaidu</p>
            <p className="text-xs text-gray-500 truncate">Store Owner</p>
          </div>
          <button
            onClick={handleSignOut}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </>
  );
};

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-background border-r border-border hidden lg:flex flex-col z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed left-0 top-0 h-full w-64 bg-background border-r border-border z-50 flex flex-col lg:hidden"
            >
              <div className="absolute top-4 right-4 lg:hidden">
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
