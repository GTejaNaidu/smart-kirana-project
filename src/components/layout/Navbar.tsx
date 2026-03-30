'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useScroll } from '@/hooks/useScroll';
import { useTheme } from '@/providers/ThemeProvider';
import Button from '@/components/ui/Button';
import AuthModal from '@/components/auth/AuthModal';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Pricing', href: '/#pricing' },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const { isScrolled } = useScroll();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setMobileOpen(false);
  };

  // Close mobile menu on route change
  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setMobileOpen(false);
    });
    return () => cancelAnimationFrame(handle);
  }, [pathname]);

  return (
    <>
      <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300',
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md shadow-sm border-b border-border' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl">
          <div className="bg-linear-to-r from-indigo-500 to-violet-500 text-white font-bold rounded-xl px-2.5 py-1 text-sm shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            SK
          </div>
          <span className="font-semibold text-foreground tracking-tight">
            Smart Kirana
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative py-1 text-sm font-medium transition-colors duration-200 group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
                <span 
                  className={cn(
                    'absolute bottom-0 left-0 w-full h-px bg-primary transition-transform duration-300 origin-left',
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200 border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="secondary" size="sm" className="hidden lg:flex" onClick={() => openAuth('login')}>
              Login
            </Button>
            <Button variant="primary" size="sm" onClick={() => openAuth('signup')}>
              Sign Up
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={mobileOpen ? "Close mobile menu" : "Open mobile menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden md:hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'py-3 px-4 rounded-xl text-base font-medium transition-colors',
                      isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              
              <div className="h-px bg-border my-4" />
              
              <div className="flex items-center justify-between px-4 py-2 mb-4">
                <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  {theme === 'dark' ? (
                    <><Sun size={14} /> <span className="text-xs">Light</span></>
                  ) : (
                    <><Moon size={14} /> <span className="text-xs">Dark</span></>
                  )}
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <Button variant="secondary" className="w-full" onClick={() => openAuth('login')}>
                  Login
                </Button>
                <Button variant="primary" className="w-full" onClick={() => openAuth('signup')}>
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
      {/* Auth Modal Portal */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        initialMode={authMode} 
      />
    </>
  );
};

export default Navbar;
