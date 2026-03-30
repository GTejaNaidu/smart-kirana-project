'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/motion';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { testimonials } from '@/lib/data';
import { cn } from '@/lib/utils';

const avatarGradients = [
  'from-indigo-400 to-violet-500',
  'from-rose-400 to-orange-400',
  'from-emerald-400 to-cyan-400',
];

const rotations = ['rotate-1', '-rotate-1', 'rotate-1'];

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('');

export const Testimonials = () => {
  const displayedTestimonials = testimonials.slice(0, 3);

  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="default">Testimonials</Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
          >
            Trusted by Store Owners
            <br />
            Across India
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-xl text-muted-foreground max-w-xl mx-auto">
            Thousands of Kirana stores are already modernizing with Smart Kirana Platform.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {displayedTestimonials.map((t, i) => (
            <motion.div key={t.name} variants={fadeUp} className={cn(rotations[i])}>
              <Card className="h-full p-6 bg-card text-card-foreground border-border">
                <div className="text-4xl text-indigo-500/40 font-serif leading-none">&ldquo;</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed italic">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm shrink-0 shadow-sm',
                      avatarGradients[i]
                    )}
                  >
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
