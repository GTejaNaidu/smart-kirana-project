"use client";

import React from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { fadeUp, staggerContainer } from "@/lib/motion";

const stats = [
  { label: "Active Stores", value: "2,500+", description: "Across 12 major cities" },
  { label: "Daily Transactions", value: "₹1.2Cr+", description: "Processed securely" },
  { label: "Revenue Growth", value: "40%", description: "Average merchant lift" },
  { label: "Customer Reach", value: "1M+", description: "Loyal local shoppers" },
];

export const Stats = () => {
  return (
    <section className="py-24 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="p-8 bg-muted/20 border-border hover:border-indigo-500/20 transition-all text-center">
                <h4 className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-2">
                  {stat.label}
                </h4>
                <div className="text-4xl font-bold text-foreground mb-2 tracking-tight">
                  {stat.value}
                </div>
                <p className="text-muted-foreground text-sm italic">
                  {stat.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
