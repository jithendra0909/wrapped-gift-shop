"use client";

import { testimonials } from "@/data/testimonials";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
      }
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Love Notes</h2>
          <p className="text-charcoal/60 text-lg">What our customers say about the Wrapped experience.</p>
        </FadeIn>
      </div>

      <div className="pl-6 md:pl-12 lg:pl-24" ref={containerRef}>
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          className="flex gap-6 cursor-grab pb-8 px-4"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring" }}
              className="min-w-[320px] md:min-w-[400px] bg-cream-50 border border-border p-8 rounded-2xl select-none"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < t.rating ? "fill-accent-500 text-accent-500" : "fill-border text-border"}`}
                  />
                ))}
              </div>
              
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-accent-100 -z-10 transform -scale-x-100" />
                <p className="text-charcoal/80 text-lg leading-relaxed mb-6 font-medium">"{t.quote}"</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center text-accent-700 font-bold font-display text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">{t.name}</h4>
                  <span className="text-xs text-charcoal/50">Verified Buyer</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
