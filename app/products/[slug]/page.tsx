import { products } from "@/data/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { formatPrice } from "@/lib/utils";
import { Star, Truck, ShieldCheck, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductGrid } from "@/components/products/ProductGrid";
import { notFound } from "next/navigation";

// Since it's App Router, we can make it a Server Component or Client Component.
// The prompt specifies client components where interactivity is needed.
// This file will wrap the interactive parts.
import { ProductDetailClient } from "./ProductDetailClient";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
