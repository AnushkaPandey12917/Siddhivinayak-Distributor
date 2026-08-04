"use client";

import { motion } from "framer-motion";
import { Package, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const FEATURED_PRODUCTS = [
  { id: 1, name: "Premium Floor Cleaner", category: "Housekeeping Chemicals", image: "✨" },
  { id: 2, name: "Heavy Duty Mop Set", category: "Cleaning Equipment", image: "🧹" },
  { id: 3, name: "Multi-fold Paper Towels", category: "Paper Products", image: "🧻" },
  { id: 4, name: "Antibacterial Hand Wash", category: "Hand Wash", image: "🧼" },
];

export function ProductsSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left flex flex-col items-center md:items-start">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-700 shadow-sm mx-auto md:mx-0"
            >
              <Package size={14} className="text-primary" />
              <span className="text-xs font-bold tracking-widest uppercase">Featured Products</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight"
            >
              Explore Our <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Premium Offerings</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/products">
              <Button className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-accent transition-all duration-300 shadow-md h-12 px-8 text-base">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative h-48 mb-6 rounded-2xl bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
                <div className="text-7xl group-hover:scale-125 transition-transform duration-700 ease-out">
                  {product.image}
                </div>
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="relative z-10">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
                  {product.category}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
