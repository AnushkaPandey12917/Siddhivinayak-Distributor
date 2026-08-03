"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Clients", href: "#clients" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-sm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50 magnetic group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl overflow-hidden relative">
            <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">SD</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span
            className={`font-bold text-xl tracking-tight transition-colors ${
              isScrolled ? "text-slate-900 dark:text-white" : "text-slate-900 dark:text-white"
            }`}
          >
            Siddhivinayak
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-2 py-1 rounded-full border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative px-4 py-2 rounded-full font-medium text-sm transition-colors text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 magnetic"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button & Actions */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Button
            className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-accent transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 magnetic group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Request Quote
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4 z-50">
          <ThemeToggle />
          <button
            className="p-2 text-slate-800 dark:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 w-full bg-white dark:bg-slate-950 pt-24 px-6 flex flex-col gap-6 md:hidden overflow-hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  className="text-4xl font-bold text-slate-800 dark:text-slate-100 hover:text-primary dark:hover:text-accent transition-colors block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="mt-8"
            >
              <Button
                size="lg"
                className="w-full rounded-full bg-primary text-white h-14 text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Request Quote
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
