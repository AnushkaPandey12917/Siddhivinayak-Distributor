"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";

const STATS = [
  { value: 2010, label: "Established", prefix: "", suffix: "", isYear: true },
  { value: 1000, label: "Products Available", prefix: "", suffix: "+", isYear: false },
  { value: 500, label: "Enterprise Clients", prefix: "", suffix: "+", isYear: false },
];

function AnimatedCounter({ value, isYear }: { value: number; isYear: boolean }) {
  const [count, setCount] = useState(isYear ? value : 0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && !isYear) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value, isYear]);

  return <span ref={ref}>{count}</span>;
}

export function StatsSection() {
  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 relative -mt-10 z-20 container mx-auto px-4 md:px-6">
      <div className="group relative bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent" />
        
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800 relative z-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="px-8 py-12 md:py-16 text-center flex flex-col items-center justify-center relative overflow-hidden group/stat hover:bg-white/5 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500 transform translate-y-full group-hover/stat:translate-y-0" />
              
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tighter relative z-10 flex items-center justify-center">
                {stat.prefix}
                <AnimatedCounter value={stat.value} isYear={stat.isYear} />
                <span className="text-primary">{stat.suffix}</span>
              </div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm md:text-base relative z-10">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
