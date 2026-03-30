'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ShoppingBag } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/lib/motion';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const avatarInitials = ['RK', 'SP', 'AM', 'VG'];

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-background relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-violet-600/15 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-32">

          {/* LEFT COLUMN */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={fadeUp}>
              <Badge variant="info" dot>
                Now in Beta • Free for early adopters
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white"
            >
              Run Your Kirana
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Like a Tech
              </span>
              <br />
              Company
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-xl text-gray-400 max-w-lg leading-relaxed"
            >
              From inventory to analytics — everything your local store needs to compete in the digital age.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex gap-4 flex-wrap">
              <Button variant="primary" size="lg" className="gap-2">
                Get Started Free
                <ArrowRight size={18} />
              </Button>
              <Button variant="secondary" size="lg" className="gap-2">
                <Play size={18} />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex items-center gap-4 flex-wrap">
              <div className="flex">
                {avatarInitials.map((initials, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 border-2 border-background flex items-center justify-center text-white text-xs font-semibold"
                    style={{ marginLeft: i > 0 ? '-12px' : 0, zIndex: avatarInitials.length - i }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-yellow-400 text-xs tracking-wide">⭐⭐⭐⭐⭐</div>
                <div className="text-sm text-gray-400">10,000+ stores already onboard</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="relative hidden lg:block">
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="rotate-3 relative"
            >
              {/* Main dashboard card */}
              <div className="bg-white/5 backdrop-blur-xl border border-border rounded-3xl p-6 shadow-2xl shadow-indigo-500/10">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Revenue Overview</span>
                  <Badge variant="success" dot>Live</Badge>
                </div>

                <div className="mt-4">
                  <div className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    ₹2,45,800
                  </div>
                  <div className="text-sm text-green-400 mt-1">+18.2% from last month</div>
                </div>

                {/* Sparkline */}
                <div className="mt-4">
                  <svg width="100%" height="60" viewBox="0 0 300 60" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 55 L30 48 L60 42 L90 38 L120 30 L150 25 L180 18 L210 22 L240 12 L270 8 L300 5"
                      fill="none"
                      stroke="url(#sparkGradient)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M0 55 L30 48 L60 42 L90 38 L120 30 L150 25 L180 18 L210 22 L240 12 L270 8 L300 5 L300 60 L0 60 Z"
                      fill="url(#sparkGradient)"
                      opacity="0.08"
                    />
                  </svg>
                </div>

                <div className="mt-4 flex justify-between">
                  <div>
                    <div className="text-xs text-gray-400">Orders Today</div>
                    <div className="text-sm font-semibold text-white mt-0.5">142</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Active Products</div>
                    <div className="text-sm font-semibold text-white mt-0.5">89</div>
                  </div>
                </div>
              </div>

              {/* Notification card */}
              <div className="absolute -bottom-8 -left-8 bg-white/5 backdrop-blur-xl border border-border rounded-2xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center shrink-0">
                  <ShoppingBag size={18} className="text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">New Order</div>
                  <div className="text-xs text-gray-400">Raj Store, Mumbai</div>
                  <div className="text-indigo-400 font-bold text-sm">₹1,240</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
