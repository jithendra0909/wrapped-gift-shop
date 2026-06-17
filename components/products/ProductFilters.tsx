"use client";

import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  activeCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
  className?: string;
}

export function ProductFilters({ activeCategory, onCategoryChange, className }: ProductFiltersProps) {
  return (
    <div className={cn("flex flex-col gap-8 w-full md:w-64 shrink-0", className)}>
      <div>
        <h3 className="font-bold text-lg text-charcoal mb-4">Categories</h3>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={cn(
              "text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              activeCategory === null ? "bg-accent-50 text-accent-700" : "text-charcoal/70 hover:bg-cream-100 hover:text-charcoal"
            )}
          >
            All Gifts
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.slug)}
              className={cn(
                "text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                activeCategory === cat.slug ? "bg-accent-50 text-accent-700" : "text-charcoal/70 hover:bg-cream-100 hover:text-charcoal"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* We could add price filters or tags here in the future */}
    </div>
  );
}
