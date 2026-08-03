"use client";

import { motion } from "framer-motion";
import { Star, Quote, MessageSquareQuote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    company: "Taj Hotels Group",
    content: "Siddhivinayak Distributors has been our primary supplier for the last 5 years. Their quality of housekeeping materials is unmatched, and their delivery is always on time.",
    rating: 5,
    avatar: "R",
  },
  {
    name: "Priya Sharma",
    company: "Apollo Hospitals",
    content: "In the healthcare sector, hygiene is non-negotiable. We trust their premium cleaning chemicals and PPE kits implicitly. Exceptional service and top-tier products.",
    rating: 5,
    avatar: "P",
  },
  {
    name: "Amit Patel",
    company: "Reliance Corporate Park",
    content: "Managing a huge facility requires reliable partners. The machinery and bulk supplies we get from them are highly durable and cost-effective. Highly recommended.",
    rating: 5,
    avatar: "A",
  },
  {
    name: "Sneha Desai",
    company: "TechPark Solutions",
    content: "Their eco-friendly range of products has helped us achieve our sustainability goals. The team is very responsive and always ready to help with our ad-hoc requirements.",
    rating: 5,
    avatar: "S",
  },
];

export function TestimonialsSection() {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="py-32 bg-slate-900 dark:bg-slate-950 relative overflow-hidden text-white">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-screen pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
          >
            <MessageSquareQuote size={14} className="text-accent" />
            <span className="text-xs font-bold tracking-widest uppercase text-slate-300">Testimonials</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Partners Say</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl font-light"
          >
            Don't just take our word for it. Hear from the enterprises that trust us with their daily operations.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-6xl mx-auto"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl h-full flex flex-col relative overflow-hidden group hover:bg-white/10 transition-colors duration-500">
                    <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 transform -rotate-12 group-hover:scale-110 transition-transform duration-500" />
                    
                    <div className="flex gap-1 mb-6 text-accent">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-slate-300 mb-8 flex-grow text-lg font-light leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/20">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-white tracking-wide">{testimonial.name}</h4>
                        <p className="text-sm text-slate-400">{testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="flex justify-center gap-4 mt-12 relative z-20">
              <CarouselPrevious className="relative inset-auto translate-x-0 translate-y-0 bg-white/10 border-white/20 hover:bg-white/20 hover:text-white text-white w-14 h-14 rounded-full transition-all" />
              <CarouselNext className="relative inset-auto translate-x-0 translate-y-0 bg-white/10 border-white/20 hover:bg-white/20 hover:text-white text-white w-14 h-14 rounded-full transition-all" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
