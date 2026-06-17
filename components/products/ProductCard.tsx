"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";
import { OrderOnWhatsAppDialog } from "@/components/whatsapp/OrderOnWhatsAppDialog";
import { useWishlist } from "@/context/WishlistContext";
import { Badge } from "@/components/ui/badge";
interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  const isWished = isInWishlist(product.id);

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 h-full"
      >
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isBestseller && (
            <Badge className="bg-accent-500 hover:bg-accent-600 border-none shadow-sm font-medium">Bestseller</Badge>
          )}
          {product.isNew && (
            <Badge className="bg-charcoal text-cream-50 hover:bg-charcoal/90 border-none shadow-sm font-medium">New</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <motion.div whileTap={{ scale: 0.8 }}>
            <Heart className={cn("w-5 h-5 transition-colors", isWished ? "fill-accent-500 text-accent-500" : "text-charcoal/50")} />
          </motion.div>
        </button>

        {/* Image */}
        <Link href={`/products/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-cream-50 block">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <Link href={`/products/${product.slug}`} className="group-hover:text-accent-500 transition-colors">
            <h3 className="font-medium text-lg text-charcoal line-clamp-1 mb-1">{product.name}</h3>
          </Link>
          
          <p className="text-sm text-charcoal/60 line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>

          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < Math.floor(product.rating || 0) ? "fill-yellow-400 text-yellow-400" : "fill-border text-border"
                )}
              />
            ))}
            <span className="text-xs text-charcoal/50 ml-1">({product.reviewCount || 0})</span>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex flex-col">
              <span className="font-semibold text-lg text-charcoal">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-charcoal/40 line-through">
                  {formatPrice(product.compareAtPrice, product.currency)}
                </span>
              )}
            </div>

            <button
              onClick={() => setDialogOpen(true)}
              className="px-4 py-2 bg-[#25D366] text-white text-sm font-medium rounded-full shadow-sm hover:bg-[#20bd5a] hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      </motion.div>

      <OrderOnWhatsAppDialog
        product={product}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
