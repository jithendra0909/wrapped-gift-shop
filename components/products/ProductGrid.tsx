"use client";

import { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { motion } from "framer-motion";
import { PackageX } from "lucide-react";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-charcoal/40">
        <PackageX className="w-16 h-16 mb-4 text-charcoal/20" />
        <h3 className="font-display text-2xl font-bold text-charcoal mb-2">No gifts found</h3>
        <p className="text-center max-w-md">Try adjusting your filters or search query to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full" viewportAmount={0}>
      {products.map((product) => (
        <motion.div
          key={product.id}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
          }}
          className="h-full"
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </StaggerContainer>
  );
}
