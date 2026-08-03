"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { CheckCircle2, Target, Eye, Shield, Sparkles } from "lucide-react";
import { MouseEvent } from "react";

// Spotlight Card Component for Bento Grid
function SpotlightCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div
      className={`group relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="relative h-full p-8 z-10 flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export function AboutSection() {
  const reasons = [
    "Premium Quality Products",
    "Competitive Market Pricing",
    "Fast & Reliable Delivery",
    "Experienced Support Team",
    "Eco-friendly Options",
  ];

  return (
    <section id="about" className="py-32 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-800"
            >
              <Sparkles size={14} className="text-accent" />
              <span className="text-xs font-bold tracking-widest uppercase">Our DNA</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight"
            >
              Redefining Standards in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Workspace Hygiene</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-md font-light leading-relaxed"
          >
            Since 2010, we've partnered with over 500 enterprises to deliver uncompromising quality in cleaning and housekeeping supplies.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {/* Main Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 lg:col-span-2 row-span-2"
          >
            <SpotlightCard className="h-full min-h-[400px] bg-slate-50 dark:bg-slate-900/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 dark:from-primary/20 dark:to-accent/10" />
              <div className="relative z-10 flex flex-col h-full justify-end">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-lg border border-slate-100 dark:border-slate-700 mb-6">
                  <Target className="w-8 h-8 text-primary dark:text-accent" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Our Mission</h3>
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-light">
                  To provide top-tier cleaning supplies that ensure healthier, safer environments while driving sustainability and operational efficiency for our partners.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-1 lg:col-span-2"
          >
            <SpotlightCard>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Our Vision</h3>
                <p className="text-slate-600 dark:text-slate-400 font-light">
                  To be the most trusted and innovative distribution partner for B2B enterprises across the region.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Values Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-1 lg:col-span-1"
          >
            <SpotlightCard className="bg-primary border-none">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Values</h3>
                <p className="text-blue-100 font-light">
                  Integrity, Quality, Customer Satisfaction, and Continuous Innovation.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Why Choose Us List Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-3 lg:col-span-1"
          >
            <SpotlightCard className="bg-slate-900 border-slate-800">
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Why Partner With Us?</h3>
              <div className="flex flex-col gap-4">
                {reasons.map((reason, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (idx * 0.1) }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    </div>
                    <span className="text-slate-300 text-sm font-medium">{reason}</span>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
