"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Heart, MessageCircle, Gift } from "lucide-react";
import { useRef } from "react";

const steps = [
  {
    icon: Search,
    title: "Browse",
    description: "Explore our curated catalog of premium gifts, from personalized keepsakes to hampers."
  },
  {
    icon: Heart,
    title: "Pick Your Favorite",
    description: "Find the perfect match for the occasion and the recipient."
  },
  {
    icon: MessageCircle,
    title: "Chat with Us",
    description: "Click 'Order on WhatsApp' to instantly connect with our team and confirm details."
  },
  {
    icon: Gift,
    title: "We Wrap & Deliver",
    description: "Sit back while we hand-wrap your gift and deliver it right to their door."
  }
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section className="py-24 bg-cream-100" ref={containerRef}>
      <div className="container mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <span className="text-accent-500 font-medium uppercase tracking-wider text-sm mb-2 block">Simple Process</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">How It Works</h2>
        </FadeIn>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-border z-0">
            <motion.div 
              className="h-full bg-accent-500 origin-left"
              style={{ width: lineHeight }}
            />
          </div>

          <StaggerContainer className="flex flex-col md:flex-row justify-between relative z-10 gap-10 md:gap-4">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
                className="flex flex-col items-center text-center max-w-[240px] mx-auto"
              >
                <div className="w-24 h-24 rounded-full bg-white border-2 border-accent-100 flex items-center justify-center mb-6 shadow-sm relative group">
                  <div className="absolute inset-0 bg-accent-50 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                  <step.icon className="w-8 h-8 text-accent-500 relative z-10" />
                  
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-charcoal text-cream-50 flex items-center justify-center font-bold text-sm border-2 border-cream-100">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-charcoal mb-2">{step.title}</h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
