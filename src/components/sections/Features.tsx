"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  BarChart3, 
  ShieldCheck, 
  LayoutPanelLeft, 
  MousePointerClick, 
  Smartphone 
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { fadeUp, staggerContainer } from "@/lib/motion";

const features = [
  {
    title: "Intelligence",
    description: "Analyze customer movement patterns in real-time to optimize your store shelf layout for maximum sales.",
    icon: LayoutPanelLeft,
    color: "from-indigo-500 to-violet-500",
  },
  {
    title: "Inventory",
    description: "Automated stock tracking with predictive ordering. Never run out of your best-sellers again.",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "1-Click Payments",
    description: "Seamless checkout experience for your customers. Support for UPI, cards, and digital wallets.",
    icon: Zap,
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Fraud Prevention",
    description: "Enterprise-grade security to protect your transactions and customer data from day one.",
    icon: ShieldCheck,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Omnichannel",
    description: "Sell in-store and online simultaneously. Your inventory is automatically synced across all platforms.",
    icon: Smartphone,
    color: "from-rose-500 to-pink-500",
  },
  {
    title: "Analytics",
    description: "Deep insights into products, performance, and store growth with easy-to-read weekly reports.",
    icon: MousePointerClick,
    color: "from-violet-500 to-purple-500",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="info">Platform Features</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-6 mb-4 tracking-tight">
            Stop guessing, <span className="text-indigo-500 font-extrabold uppercase tracking-tight">start knowing.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We give context to your commerce. Every feature is designed to give you the data you need to grow your business.
          </p>
        </div>

        {/* Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="p-8 h-full bg-muted/20 border-border hover:border-indigo-500/30 group transition-all duration-300">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/10 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
