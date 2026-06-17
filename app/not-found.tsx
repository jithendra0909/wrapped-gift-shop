"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { PackageOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-cream-50 flex flex-col items-center justify-center px-6">
      <FadeIn className="flex flex-col items-center text-center max-w-md">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm">
          <PackageOpen className="w-12 h-12 text-accent-500" />
        </div>
        <h1 className="font-display text-5xl font-bold text-charcoal mb-4">Oh no!</h1>
        <h2 className="text-2xl font-medium text-charcoal/80 mb-6">This gift seems to be missing.</h2>
        <p className="text-charcoal/60 mb-10">
          The page or product you're looking for doesn't exist or has been moved. Let's get you back to the gifts.
        </p>
        <Link 
          href="/products"
          className="px-8 py-4 bg-charcoal text-cream-50 font-medium rounded-full hover:bg-accent-500 hover:text-white transition-colors"
        >
          Return to Shop
        </Link>
      </FadeIn>
    </div>
  );
}
