'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/motion';

export const CTABanner = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600">
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/20 blur-3xl pointer-events-none opacity-20" />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/20 blur-2xl pointer-events-none opacity-20" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-widest border border-white/20">
              Limited Early Access
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl lg:text-5xl font-bold text-white tracking-tight"
          >
            Start Selling Online Today
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-4 text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Join 10,000+ stores already growing with Smart Kirana Platform. Free forever for your first store.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-2xl hover:bg-gray-100 transition-colors whitespace-nowrap text-sm shadow-lg"
            >
              Get Early Access →
            </motion.button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-white/60 text-sm">
            No credit card required • Setup in 5 minutes • Cancel anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
