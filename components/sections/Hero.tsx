"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitText } from "@/components/motion/SplitText";
import { FadeIn } from "@/components/motion/FadeIn";
import { RibbonSvg } from "@/components/illustrations/RibbonSvg";
import { ConfettiSvg } from "@/components/illustrations/ConfettiSvg";
import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { OrderOnWhatsAppDialog } from "@/components/whatsapp/OrderOnWhatsAppDialog";
import { useState } from "react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <>
      <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-cream-50 pt-20">
        {/* Animated Background Mesh/Noise */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        {/* Floating Decorative Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] text-accent-500/20 w-32 h-32 hidden md:block z-0"
        >
          <RibbonSvg className="w-full h-full" />
        </motion.div>
        
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-[10%] text-accent-500/10 w-48 h-48 hidden md:block z-0"
        >
          <ConfettiSvg className="w-full h-full" />
        </motion.div>

        {/* Hero Content */}
        <motion.div style={{ y, opacity }} className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center">
          <FadeIn delay={0.1}>
            <span className="inline-block py-1 px-3 rounded-full bg-accent-50 border border-accent-100 text-accent-600 text-sm font-medium mb-6 uppercase tracking-wider">
              Curated with love
            </span>
          </FadeIn>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-charcoal tracking-tight leading-[1.1] max-w-4xl mx-auto mb-8">
            <SplitText text="The Art of Joyful Gifting." delay={0.2} />
          </h1>
          
          <FadeIn delay={0.6}>
            <p className="text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover beautifully curated hampers, personalized keepsakes, and premium boxes. Order seamlessly on WhatsApp, and let us handle the magic of wrapping and delivery.
            </p>
          </FadeIn>

          <FadeIn delay={0.8} className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              href="/products"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal text-cream-50 rounded-full font-medium overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Gifts
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left ease-out duration-300" />
            </Link>
            
            <button
              onClick={() => setDialogOpen(true)}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-charcoal border-2 border-border rounded-full font-medium hover:border-[#25D366] hover:text-[#25D366] transition-all"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              Chat on WhatsApp
            </button>
          </FadeIn>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/40"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-charcoal/40 to-transparent" />
        </motion.div>
      </section>

      <OrderOnWhatsAppDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
