"use client";

import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import Link from "next/link";
import { motion } from "framer-motion";

export function FeaturedProducts() {
  // Grab some bestsellers
  const featured = products.filter(p => p.isBestseller).slice(0, 4);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <FadeIn className="mb-16 flex flex-col items-center text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Trending Now</h2>
          <p className="text-charcoal/60 text-lg max-w-2xl">
            Our most loved gifts this season. Curated for maximum joy and guaranteed to leave a lasting impression.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featured.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4} className="mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-8 py-4 bg-cream-100 text-charcoal font-medium rounded-full hover:bg-accent-500 hover:text-white transition-colors"
          >
            View All Gifts
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
