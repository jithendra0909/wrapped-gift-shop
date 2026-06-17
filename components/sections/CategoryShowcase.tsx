"use client";

import { categories } from "@/data/categories";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function CategoryShowcase() {
  return (
    <section className="py-24 bg-cream-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <FadeIn className="mb-12 flex items-end justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Shop by Occasion</h2>
            <p className="text-charcoal/60 text-lg">Browse our thoughtfully curated categories to find the perfect expression of your affection.</p>
          </div>
          <Link href="/products" className="hidden md:inline-flex text-accent-500 font-medium hover:underline underline-offset-4">
            View all categories →
          </Link>
        </FadeIn>

        {/* Mobile Horizontal Scroll / Desktop Grid */}
        <StaggerContainer className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
              whileHover={{ scale: 1.02 }}
              className="min-w-[85vw] sm:min-w-[300px] md:min-w-0 shrink-0 snap-center relative group rounded-2xl overflow-hidden aspect-[4/3] bg-charcoal"
            >
              <Link href={`/category/${category.slug}`} className="block w-full h-full">
                <Image
                  src={category.heroImage}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none" />
                
                {/* Shine Sweep Hover Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-tr from-transparent via-white to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-1000 ease-out pointer-events-none" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{category.name}</h3>
                  <p className="text-white/80 text-sm line-clamp-2">{category.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
        
        <div className="mt-4 md:hidden text-center">
          <Link href="/products" className="inline-flex text-accent-500 font-medium hover:underline underline-offset-4">
            View all categories →
          </Link>
        </div>
      </div>
    </section>
  );
}
