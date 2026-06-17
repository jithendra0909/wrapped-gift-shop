"use client";

import Link from "next/link";
import { MessageCircle, Heart } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/illustrations/SocialIcons";
import { siteConfig } from "@/data/site-config";
import { WaveDividerSvg } from "@/components/illustrations/WaveDividerSvg";
import { categories } from "@/data/categories";

export function Footer() {
  return (
    <footer className="relative bg-charcoal text-cream-50 pt-20 pb-10 mt-20 overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 w-full text-cream-50 -translate-y-[99%]">
        <WaveDividerSvg className="w-full h-12 md:h-24 fill-current transform rotate-180" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div className="flex flex-col gap-6">
          <Link href="/" className="font-display text-4xl font-bold">
            {siteConfig.brandName}
          </Link>
          <p className="text-cream-50/70 text-sm max-w-sm">
            Premium gifting, made effortless. We specialize in curating memories that last a lifetime, beautifully wrapped and delivered to their door.
          </p>
          <div className="flex items-center gap-4">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-cream-50/10 flex items-center justify-center hover:bg-accent-500 transition-colors">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-cream-50/10 flex items-center justify-center hover:bg-accent-500 transition-colors">
              <FacebookIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-lg mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-cream-50/70 text-sm">
            <li><Link href="/" className="hover:text-accent-500 transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-accent-500 transition-colors">Shop All Gifts</Link></li>
            <li><Link href="/about" className="hover:text-accent-500 transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-accent-500 transition-colors">Contact & FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-lg mb-6">Categories</h4>
          <ul className="flex flex-col gap-4 text-cream-50/70 text-sm">
            {categories.slice(0, 4).map(cat => (
              <li key={cat.id}>
                <Link href={`/category/${cat.slug}`} className="hover:text-accent-500 transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-lg mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-cream-50/70 text-sm">
            <li>Email: {siteConfig.email}</li>
            <li>Hours: {siteConfig.businessHours}</li>
            <li className="mt-4">
              <a 
                href={`https://wa.me/${siteConfig.businessWhatsAppNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#20bd5a] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-8 border-t border-cream-50/10 flex flex-col md:flex-row items-center justify-between text-xs text-cream-50/50">
        <p>&copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
        <p className="mt-2 md:mt-0 flex items-center gap-1">
          Made with care <Heart className="w-3 h-3 text-accent-500" /> for joyful giving.
        </p>
      </div>
    </footer>
  );
}
