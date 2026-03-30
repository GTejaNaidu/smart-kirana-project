'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Static import for above-the-fold content
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Footer } from '@/components/layout/Footer';

// Dynamic imports for below-the-fold content to improve initial load performance
const Features = dynamic(() => import('@/components/sections/Features'), {
  ssr: false,
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const Stats = dynamic(() => import('@/components/sections/Stats'), {
  ssr: false,
  loading: () => <div className="py-24 animate-pulse bg-indigo-500/5" />,
});

const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), {
  ssr: false,
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const CTABanner = dynamic(() => import('@/components/sections/CTABanner'), {
  ssr: false,
  loading: () => <div className="py-24 animate-pulse bg-indigo-600/10" />,
});

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-background text-foreground min-h-screen flex flex-col"
    >
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        
        <Suspense fallback={<div className="py-32 animate-pulse bg-white/5" />}>
          <Features />
        </Suspense>
        
        <Suspense fallback={<div className="py-24 animate-pulse bg-indigo-500/5" />}>
          <Stats />
        </Suspense>
        
        <Suspense fallback={<div className="py-32 animate-pulse bg-white/5" />}>
          <Testimonials />
        </Suspense>
        
        <Suspense fallback={<div className="py-24 animate-pulse bg-indigo-600/10" />}>
          <CTABanner />
        </Suspense>
      </main>

      <Footer />
    </motion.div>
  );
}
