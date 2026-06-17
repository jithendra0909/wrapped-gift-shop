"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { InstagramIcon } from "@/components/illustrations/SocialIcons";
import { siteConfig } from "@/data/site-config";

const images = [
  "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1576088223403-12ce3f73af73?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1515562141207-7a8efaf06e98?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400",
];

export function GalleryStrip() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-8 flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold text-charcoal">@wrappedgifts</h3>
        <a 
          href={siteConfig.socials.instagram} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 text-accent-500 font-medium hover:text-accent-600 transition-colors"
        >
          <InstagramIcon className="w-5 h-5" />
          Follow Us
        </a>
      </div>

      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap"
        >
          {/* Double the images for seamless loop */}
          {[...images, ...images].map((src, idx) => (
            <div key={idx} className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 mx-2 group overflow-hidden rounded-xl">
              <Image
                src={src}
                alt="Instagram gallery image"
                fill
                sizes="(max-width: 768px) 192px, 256px"
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <InstagramIcon className="w-8 h-8 text-white" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
