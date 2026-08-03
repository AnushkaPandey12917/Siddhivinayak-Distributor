"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Package, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "All",
  "Housekeeping Chemicals",
  "Cleaning Equipment",
  "Paper Products",
  "Hand Wash",
  "Garbage Bags"
];

const PRODUCTS = [
  {
    id: 1,
    name: "Premium Floor Cleaner",
    category: "Housekeeping Chemicals",
    description: "Industrial grade floor cleaner with long-lasting fragrance.",
    image: "bg-blue-100",
  },
  {
    id: 2,
    name: "Heavy Duty Mop Set",
    category: "Cleaning Equipment",
    description: "Microfiber mop with double bucket system for commercial use.",
    image: "bg-indigo-100",
  },
  {
    id: 3,
    name: "Multi-fold Paper Towels",
    category: "Paper Products",
    description: "Ultra-absorbent 2-ply paper towels. 4000 pulls per carton.",
    image: "bg-sky-100",
  },
  {
    id: 4,
    name: "Antibacterial Hand Wash",
    category: "Hand Wash",
    description: "Gentle on hands, tough on germs. 5L economy pack.",
    image: "bg-teal-100",
  },
  {
    id: 5,
    name: "Glass & Surface Cleaner",
    category: "Housekeeping Chemicals",
    description: "Streak-free shine formula for glass, mirrors, and surfaces.",
    image: "bg-blue-100",
  },
  { id: 1, name: "Premium Floor Cleaner", category: "Chemicals", price: "Bulk Only", image: "✨" },
  { id: 2, name: "Microfiber Mop Pro", category: "Housekeeping", price: "Ask for Quote", image: "🧹" },
  { id: 3, name: "Industrial Vacuum C200", category: "Machinery", price: "Bulk Only", image: "🔌" },
  { id: 4, name: "Heavy Duty Hand Wash", category: "Washroom", price: "Ask for Quote", image: "🧼" },
  { id: 5, name: "Nitrile Gloves Pack", category: "PPE", price: "Bulk Only", image: "🧤" },
  { id: 6, name: "Glass Cleaning Kit", category: "Housekeeping", price: "Ask for Quote", image: "🪟" },
];

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-32 bg-slate-50 dark:bg-slate-900 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <Package size={14} className="text-primary" />
              <span className="text-xs font-bold tracking-widest uppercase">Catalogue</span>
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

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 h-14 pl-12 pr-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
            />
          </motion.div>
        </div>

        {/* Categories */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 magnetic ${
                activeCategory === category
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Image Placeholder */}
                <div className="relative h-64 mb-6 rounded-2xl bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
                  <motion.div 
                    className="text-7xl group-hover:scale-125 transition-transform duration-700 ease-out"
                  >
                    {product.image}
                  </motion.div>
                  
                  {/* Spotlight Hover Effect on Image */}
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="relative z-10">
                  <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-6">
                    <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">
                      {product.price}
                    </span>
                    <Button 
                      variant="ghost" 
                      className="rounded-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-primary hover:text-white dark:hover:bg-accent dark:hover:text-slate-900 transition-all magnetic"
                    >
                      Details <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <Search size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No products found</h3>
            <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or category filter.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
