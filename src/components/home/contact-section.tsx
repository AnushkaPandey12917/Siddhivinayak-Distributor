"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Phone, Clock, Mail, Send, CheckCircle2 } from "lucide-react";
import { submitContactForm } from "@/lib/api-client";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await submitContactForm(formData);
      if (res.success) {
        setSuccessMsg(res.message || "Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setErrorMsg(res.message || "Failed to send message.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
            Chat with us on <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400">WhatsApp</span> or Send Message
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 p-8 md:p-14 relative">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-green-500/10 blur-[80px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-400/10 blur-[80px]" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Direct WhatsApp & Info */}
            <div className="flex flex-col items-start text-left">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-100/50">
                <MessageCircle size={40} />
              </div>
              
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Instant Assistance</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8 text-base">
                Have a bulk requirement for housekeeping materials? Connect directly with our team on WhatsApp for immediate pricing and availability.
              </p>

              <a href="https://wa.me/919833754551" target="_blank" rel="noopener noreferrer" className="mb-10 inline-block w-full sm:w-auto">
                <button className="group relative flex items-center justify-center h-14 px-8 bg-[#25D366] text-white rounded-full text-lg font-semibold overflow-hidden transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
                  <span className="relative flex items-center gap-3">
                    <MessageCircle className="w-5 h-5" />
                    Chat on WhatsApp
                  </span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </a>

              <div className="grid grid-cols-2 gap-6 w-full pt-8 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold mb-1">
                    <Phone size={16} className="text-primary" /> Phone
                  </div>
                  <a href="tel:+919833754551" className="text-xs text-slate-500 dark:text-slate-400 hover:text-primary transition-colors block">+91 98337 54551</a>
                  <a href="tel:+919821366797" className="text-xs text-slate-500 dark:text-slate-400 hover:text-primary transition-colors block">+91 98213 66797</a>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold mb-1">
                    <Mail size={16} className="text-primary" /> Email
                  </div>
                  <a href="mailto:siddhivinayak77d@gmail.com" className="text-xs text-slate-500 dark:text-slate-400 hover:text-primary transition-colors block">siddhivinayak77d@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-700/60">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Send Us a Message</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Fill in your inquiry and we will get back to you within 24 hours.</p>

              {successMsg && (
                <div className="p-3 mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 size={16} /> {successMsg}
                </div>
              )}
              {errorMsg && (
                <div className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name *"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs"
                  />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Subject (e.g. Bulk Cleaning Supplies)"
                    className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs"
                  />
                </div>
                <div>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message or requirement details..."
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-accent font-semibold text-xs transition-all flex items-center justify-center gap-2"
                >
                  {loading ? "Sending Message..." : <><Send size={14} /> Send Message</>}
                </Button>
              </form>
            </div>
          </div>

          <div className="w-full mt-12 rounded-2xl overflow-hidden shadow-lg h-[350px] border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 relative">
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
    </section>
  );
}
