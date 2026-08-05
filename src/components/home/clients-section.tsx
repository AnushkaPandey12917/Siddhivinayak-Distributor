"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { getClients } from "@/lib/api-client";

export function ClientsSection() {
  const [clients, setClients] = useState<string[]>([]);

  useEffect(() => {
    getClients()
      .then((res) => {
        if (res.success && Array.isArray(res.clients)) {
          setClients(res.clients.map((c: any) => c.name));
        }
      })
      .catch((err) => console.error("Marquee clients fetch error:", err));
  }, []);

  const displayList = clients.length > 0 ? clients : [
    "Vetoquinol India Animal Health Pvt. Ltd.",
    "SMA Solar India Pvt. Ltd.",
    "Shree Total Solutions",
    "BVC Group Pvt. Ltd.",
    "Suyog Industries Estate",
    "GE Health India",
    "Navneet Publication Pvt. Ltd."
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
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

      <div className="relative flex overflow-x-hidden group mb-12">
        {/* Left/Right Fade Masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent" />

        {/* Marquee Track */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {[...displayList, ...displayList, ...displayList].map((client, idx) => (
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
      
      <div className="flex justify-center relative z-10">
        <Link href="/clients">
          <Button variant="outline" className="rounded-full border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 h-12 px-8 text-base shadow-sm hover:shadow-md">
            View All Clients
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
