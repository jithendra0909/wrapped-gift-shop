"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { formatPrice } from "@/lib/utils";
import { Star, Truck, ShieldCheck, Heart, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductGrid } from "@/components/products/ProductGrid";
import { OrderOnWhatsAppDialog } from "@/components/whatsapp/OrderOnWhatsAppDialog";
import { useWishlist } from "@/context/WishlistContext";
import { FadeIn } from "@/components/motion/FadeIn";
import Link from "next/link";
import { categories } from "@/data/categories";
export function ProductDetailClient({ product, relatedProducts }: { product: Product, relatedProducts: Product[] }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWished = isInWishlist(product.id);
  const category = categories.find(c => c.id === product.categoryId);

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-charcoal/50 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-charcoal transition-colors">Products</Link>
          <span>/</span>
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-charcoal transition-colors">{category.name}</Link>
              <span>/</span>
            </>
          )}
          <span className="text-charcoal truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
          <FadeIn noVertical>
            <ProductGallery images={product.images} />
          </FadeIn>

          <FadeIn delay={0.2} className="flex flex-col">
            <div className="mb-6 flex flex-wrap gap-2">
              {product.isBestseller && <Badge className="bg-accent-500 hover:bg-accent-600 border-none">Bestseller</Badge>}
              {product.isNew && <Badge className="bg-charcoal text-cream-50 hover:bg-charcoal/90 border-none">New</Badge>}
              <Badge variant="outline" className="text-charcoal border-border capitalize bg-cream-50">{product.availability.replace("-", " ")}</Badge>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? "fill-yellow-400 text-yellow-400" : "fill-border text-border"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-charcoal/60 underline decoration-border underline-offset-4">
                {product.reviewCount} Reviews
              </span>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-bold text-3xl text-charcoal">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-charcoal/40 line-through">
                  {formatPrice(product.compareAtPrice, product.currency)}
                </span>
              )}
            </div>

            <p className="text-charcoal/70 text-lg leading-relaxed mb-10">
              {product.longDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => setDialogOpen(true)}
                className="flex-1 px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#20bd5a] hover:shadow-lg transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="px-8 py-4 bg-cream-50 text-charcoal border-2 border-border font-bold rounded-full hover:border-accent-500 hover:bg-accent-50 transition-all flex items-center justify-center gap-2"
              >
                <Heart className={`w-5 h-5 transition-colors ${isWished ? "fill-accent-500 text-accent-500" : ""}`} />
                {isWished ? "Saved" : "Save"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-border">
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 text-accent-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-charcoal text-sm">Fast Delivery</h4>
                  <p className="text-xs text-charcoal/60 mt-1">2-3 days standard delivery.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-accent-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-charcoal text-sm">Premium Quality</h4>
                  <p className="text-xs text-charcoal/60 mt-1">Hand-wrapped with care.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {relatedProducts.length > 0 && (
          <FadeIn className="pt-16 border-t border-border">
            <h2 className="font-display text-3xl font-bold text-charcoal mb-8 text-center">You might also like</h2>
            <ProductGrid products={relatedProducts} />
          </FadeIn>
        )}
      </div>
      
      {/* Mobile sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border z-40 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setDialogOpen(true)}
          className="w-full py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#20bd5a] flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          Order Now
        </button>
      </div>

      <OrderOnWhatsAppDialog
        product={product}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}
