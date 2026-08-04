"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Split text for character animation
  const title = "SIDDHIVINAYAK DISTRIBUTORS";
  
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      }
    }
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 200 } }
  };

  return (
    <section ref={ref} id="home" className="relative min-h-[100vh] flex items-center justify-center pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Animated Mesh Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none mix-blend-multiply dark:mix-blend-screen opacity-70">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-200/50 dark:bg-blue-900/30 blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-teal-200/40 dark:bg-teal-900/20 blur-[100px]"
        />
        
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-[0.05]" />
      </div>

      <motion.div style={{ y: y1, opacity }} className="container mx-auto px-4 md:px-6 relative z-10 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-2xl px-2 sm:px-4 md:px-0 mx-auto md:mx-0 w-full overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-white/10 text-primary dark:text-accent w-fit border border-blue-200/50 dark:border-white/10 backdrop-blur-md shadow-sm"
            >
              <Star size={14} className="fill-current" />
              <span className="text-xs font-bold tracking-widest uppercase">Trusted Since 2010</span>
            </motion.div>
            
            <motion.h1 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-slate-900 dark:text-white tracking-tight break-words sm:break-normal whitespace-normal max-w-full"
            >
              {title.split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-3 mb-2">
                  {word === "DISTRIBUTORS" ? (
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                      {word.split("").map((char, j) => (
                        <motion.span key={j} variants={letterVariants} className="inline-block">{char}</motion.span>
                      ))}
                    </span>
                  ) : (
                    word.split("").map((char, j) => (
                      <motion.span key={j} variants={letterVariants} className="inline-block">{char}</motion.span>
                    ))
                  )}
                </span>
              ))}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed font-light break-words"
            >
              Super Stockist of Housekeeping Cleaning Materials Suppliers
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto items-center justify-center md:justify-start"
            >
              <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-accent transition-all shadow-xl hover:shadow-primary/25 magnetic group">
                Explore Products
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg border-2 border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-accent hover:text-primary transition-all bg-white/50 dark:bg-slate-900/50 backdrop-blur-md magnetic text-slate-900 dark:text-white">
                Contact Us
              </Button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="flex items-center justify-center md:justify-start gap-3 sm:gap-6 mt-8 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium flex-wrap"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-500" size={20} />
                <span>100% Genuine</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-500" size={20} />
                <span>Fast Delivery</span>
              </div>
            </motion.div>
          </div>
          
          {/* Visual Content - 3D Floating Mockup */}
          <motion.div
            style={{ y: y2 }}
            className="relative h-[500px] lg:h-[700px] w-full flex items-center justify-center perspective-[1000px]"
          >
            <motion.div 
              initial={{ opacity: 0, rotateX: 20, rotateY: -20, scale: 0.8 }}
              animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, type: "spring", damping: 20 }}
              className="relative w-full max-w-[500px] aspect-[4/5] transform-style-3d group"
            >
              {/* Back Layer Layer */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-[40px] shadow-2xl opacity-80 dark:opacity-60 transform rotate-6 translate-z-[-50px] blur-sm transition-transform duration-500 group-hover:rotate-12"
              />
              
              {/* Front Glass Layer */}
              <div 
                className="absolute inset-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-10 text-center overflow-hidden translate-z-[50px] group-hover:bg-white/50 dark:group-hover:bg-slate-900/50 transition-colors duration-500"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/30 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10 w-40 h-40 mb-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700">
                  <div className="text-primary dark:text-accent opacity-80 text-6xl font-bold tracking-tighter">SD</div>
                </div>
                <h3 className="relative z-10 text-3xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Premium Quality</h3>
                <p className="relative z-10 text-slate-600 dark:text-slate-400 font-medium">Professional grade cleaning solutions for enterprise.</p>
              </div>
              
              {/* Floating elements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -top-12 -right-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/50 dark:border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-xl translate-z-[100px] hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400 font-bold text-lg">
                  500+
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Happy Clients</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Across the region</div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-10 -left-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/50 dark:border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-xl translate-z-[120px] hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-primary dark:text-accent font-bold text-lg">
                  14+
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Years Exp.</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Trusted supplier</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          
        </div>
      </motion.div>
    </section>
  );
}
