import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/motion/FadeIn";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find(c => c.slug === params.slug);
  
  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(p => p.categoryId === category.id);

  return (
    <div className="min-h-screen bg-cream-50 pt-32 pb-24">
      <div className="container mx-auto px-6">
        <FadeIn className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">{category.name}</h1>
          <p className="text-charcoal/60 text-lg">{category.description}</p>
        </FadeIn>

        <ProductGrid products={categoryProducts} />
      </div>
    </div>
  );
}
