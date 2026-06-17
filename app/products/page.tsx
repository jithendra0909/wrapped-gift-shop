"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import { FadeIn } from "@/components/motion/FadeIn";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = activeCategory 
    ? products.filter(p => p.categoryId === `cat_${activeCategory === 'personalized-gifts' ? 1 : activeCategory === 'hampers-combos' ? 2 : activeCategory === 'home-decor' ? 3 : activeCategory === 'jewelry-accessories' ? 4 : activeCategory === 'stationery-desk' ? 5 : 6}`) 
    // Fallback simple matching since slug != id directly. Better: find category by slug, then match categoryId
    : products;

  return (
    <div className="min-h-screen bg-cream-50 pt-32 pb-24">
      <div className="container mx-auto px-6">
        <FadeIn className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Shop All Gifts</h1>
          <p className="text-charcoal/60 text-lg">Browse our entire collection of premium curated gifts.</p>
        </FadeIn>

        <div className="flex flex-col md:flex-row gap-12">
          <FadeIn delay={0.2} noVertical>
            <ProductFilters activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          </FadeIn>
          
          <div className="flex-1 min-w-0">
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}
