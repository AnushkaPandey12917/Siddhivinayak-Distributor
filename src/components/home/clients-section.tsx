"use client";

import { motion } from "framer-motion";

const CLIENTS = [
  "Acme Corp", "TechNova", "Global Industries", "Stellar Solutions", "Prime Logistics",
  "Apex Manufacturing", "Nexus Health", "Quantum Retail", "Elevate Hospitality", "Pinnacle Ed"
];

export function ClientsSection() {
  return (
    <section id="clients" className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] dark:opacity-[0.04]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-4">
            Trusted by Industry Leaders
          </p>
        </motion.div>
      </div>

      <div className="relative flex overflow-x-hidden group">
        {/* Left/Right Fade Masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent" />

        {/* Marquee Track */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center mx-8 md:mx-12 min-w-max transition-all duration-300 filter grayscale opacity-40 hover:grayscale-0 hover:opacity-100 hover:scale-110 cursor-pointer"
            >
              <span className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-200 tracking-tighter">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
