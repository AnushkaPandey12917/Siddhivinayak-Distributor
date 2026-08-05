"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, User, Award, Clock, Shield } from "lucide-react";
import { getCompanyProfile } from "@/lib/api-client";

export default function AboutPage() {
  const [profile, setProfile] = useState<any>({
    name: "Siddhivinayak Distributors",
    established: "September 2010",
    type: "Proprietor Firm",
    description: "Supplier of Housekeeping Cleaning Materials for Residential & Commercial Premises.",
    leadership: [
      { name: "Mrs. Pushpa D. More", role: "Proprietor" },
      { name: "Mr. Dyaneshwar More", role: "Management" }
    ],
    experience: "5+ Years",
  });

  useEffect(() => {
    getCompanyProfile()
      .then((res) => {
        if (res.success && res.profile) {
          setProfile(res.profile);
        }
      })
      .catch((err) => console.error("About profile error:", err));
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Hero Section */}
      <section className="pb-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-slate-50 to-slate-50 dark:from-primary/5 dark:via-slate-950 dark:to-slate-950" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-bold tracking-widest uppercase">Our Story</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-6"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{profile.name.toUpperCase()}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Established in {profile.established} as a {profile.type}, we are a {profile.description}
          </motion.p>
        </div>
      </section>

      {/* Stats / Info Section */}
      <section className="py-12 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 backdrop-blur-sm relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4"><Clock className="w-8 h-8 text-primary" /></div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">2010</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Established</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4"><User className="w-8 h-8 text-accent" /></div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{profile.experience}</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Management Exp.</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4"><Award className="w-8 h-8 text-primary" /></div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Premium</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Quality</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4"><Shield className="w-8 h-8 text-accent" /></div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">100%</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Trusted</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Leadership Team</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">The visionaries driving our commitment to excellence.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {profile.leadership && profile.leadership.map((leader: any, idx: number) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden group text-center"
              >
                <div className={`absolute top-0 ${idx % 2 === 0 ? 'right-0' : 'left-0'} w-32 h-32 ${idx % 2 === 0 ? 'bg-primary/10' : 'bg-accent/10'} rounded-full blur-[40px] group-hover:${idx % 2 === 0 ? 'bg-primary/20' : 'bg-accent/20'} transition-all duration-500`} />
                <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
                  <User className={`w-10 h-10 ${idx % 2 === 0 ? 'text-primary' : 'text-accent'}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{leader.name}</h3>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{leader.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
