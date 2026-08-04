"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, MapPin } from "lucide-react";

const ALL_CLIENTS = [
  { name: "Vetoquinol India Animal Health Pvt Ltd", location: "Hiranandani" },
  { name: "SMA Solar India Pvt Ltd", location: "Hiranandani" },
  { name: "Shree Total Solutions", location: "Vikhroli" },
  { name: "BVC Group Pvt Ltd", location: "Andheri" },
  { name: "Suyog Industries Estate", location: "Vikhroli (W)" },
  { name: "Unique Enterprises", location: "Vikhroli (W)" },
  { name: "GE Health India", location: "Vikhroli" },
  { name: "Hind Rajasthan Co-op Commercial Premises", location: "Dadar (E)" },
  { name: "New Satara Co-op Society", location: "Ghatkopar (W)" },
  { name: "Gangawadi Co-op Society", location: "Ghatkopar (W)" },
  { name: "Dhaval Colour Chem Pvt Ltd", location: "Andheri (E)" },
  { name: "Navneet Publication Pvt Ltd", location: "Andheri (E)" },
  { name: "Navjivan Distributors Pvt Ltd", location: "Andheri (E)" },
  { name: "Play Health & Fitness Center", location: "Bandra (W)" },
  { name: "Rambha Tower Co-op Hsg Society", location: "Ghatkopar (W)" }
];

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClients = ALL_CLIENTS.filter(client => 
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] dark:opacity-[0.04] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-800"
            >
              <Users size={14} className="text-primary" />
              <span className="text-xs font-bold tracking-widest uppercase">Our Partners</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight"
            >
              Trusted by <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Industry Leaders</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search clients or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 h-14 pl-12 pr-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
            />
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client, idx) => (
              <motion.div
                key={client.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: (idx % 10) * 0.05 }}
                className="group flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-100 dark:border-slate-800/60 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-800 mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <span className="text-xl font-bold text-slate-500 dark:text-slate-400">{client.name.charAt(0)}</span>
                </div>
                <h3 className="text-center font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary dark:group-hover:text-white transition-colors line-clamp-2 mb-3 h-12 flex items-center">
                  {client.name}
                </h3>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:border-primary/30 group-hover:bg-primary/5 transition-colors">
                  <MapPin size={12} className="text-primary" />
                  {client.location}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredClients.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <Search size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No clients found</h3>
            <p className="text-slate-500 dark:text-slate-400">Try adjusting your search query.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
