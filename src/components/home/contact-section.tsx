"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin, Phone, Clock, Mail } from "lucide-react";

export function ContactSection() {
  return (
    <section className="pt-24 pb-16 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 mb-6 border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <MessageCircle size={14} className="text-primary" />
            <span className="text-xs font-bold tracking-widest uppercase">Get in Touch</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight"
          >
            Chat with us on <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400">WhatsApp</span>
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 p-10 md:p-16 relative">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-green-500/20 blur-[80px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-400/20 blur-[80px]" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-green-100/50">
              <MessageCircle size={48} />
            </div>
            
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">We are here to help!</h3>
            
            <a href="https://wa.me/919833754551" target="_blank" rel="noopener noreferrer" className="mb-12 inline-block">
              <button className="group relative flex items-center justify-center h-16 px-10 bg-[#25D366] text-white rounded-full text-xl font-medium overflow-hidden transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <span className="relative flex items-center gap-3">
                  <MessageCircle className="w-6 h-6" />
                  Chat on WhatsApp
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </a>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 w-full mt-8 border-t border-slate-200 dark:border-slate-800 pt-12">
              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-slate-600 dark:text-slate-400">
                  <Phone size={24} />
                </div>
                <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">Phone</h4>
                <div className="flex flex-col gap-1">
                  <a href="tel:+919833754551" className="text-slate-500 dark:text-slate-400 font-light hover:text-primary transition-colors">+91 98337 54551</a>
                  <a href="tel:+919821366797" className="text-slate-500 dark:text-slate-400 font-light hover:text-primary transition-colors">+91 98213 66797</a>
                </div>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-slate-600 dark:text-slate-400">
                  <Mail size={24} />
                </div>
                <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">Email</h4>
                <a href="mailto:siddhivinayak77d@gmail.com" className="text-slate-500 dark:text-slate-400 font-light hover:text-primary transition-colors">
                  siddhivinayak77d<br className="hidden md:block xl:hidden" />@gmail.com
                </a>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-slate-600 dark:text-slate-400">
                  <Clock size={24} />
                </div>
                <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">Business Hours</h4>
                <p className="text-slate-500 dark:text-slate-400 font-light">Mon-Sat: 10AM - 6PM</p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-slate-600 dark:text-slate-400">
                  <MapPin size={24} />
                </div>
                <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">Address</h4>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Shree+Laxmi+Stores,+Ganesh+Chowk,+Golibar+Cross+Road,+Altaf+Nagar,+Ghatkopar+West,+Mumbai+400086" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-500 dark:text-slate-400 font-light hover:text-primary transition-colors"
                >
                  Shree Laxmi Stores, Ganesh Chowk, Golibar Cross Road, Altaf Nagar, Ghatkopar (West), Mumbai – 400086
                </a>
              </div>
            </div>
            
            <div className="w-full mt-12 rounded-2xl overflow-hidden shadow-lg h-[400px] border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.903823481267!2d72.9048386!3d19.083818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c631b1d1f053%3A0xa19cc90ffb57574b!2sGhatkopar%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714578945672!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
