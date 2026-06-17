"use client";

import { useState } from "react";
import Link from "next/link";
import { useScroll, useTransform, motion } from "framer-motion";
import { Menu, Heart } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { MobileNav } from "./MobileNav";
import { useWishlist } from "@/context/WishlistContext";
import { AnnouncementBar } from "./AnnouncementBar";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop All" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { wishlist } = useWishlist();
  
  const { scrollY } = useScroll();
  
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.8]);
  const blurValue = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(8px)"]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const py = useTransform(scrollY, [0, 80], ["1.5rem", "1rem"]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
        <AnnouncementBar />
        
        <motion.header
          className="relative px-6 md:px-12 flex items-center justify-between transition-all"
          style={{
            paddingTop: py,
            paddingBottom: py,
            backgroundColor: `rgba(251, 247, 240, ${bgOpacity.get()})`,
            backdropFilter: blurValue,
            borderBottom: `1px solid rgba(229, 229, 229, ${borderOpacity.get()})`,
          }}
        >
          <Link href="/" className="font-display text-3xl md:text-4xl font-bold text-charcoal z-10 hover:opacity-80 transition-opacity">
            {siteConfig.brandName}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal/80 hover:text-accent-500 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 z-10">
            <button className="relative p-2 text-charcoal hover:text-accent-500 transition-colors" aria-label="Wishlist">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
              )}
            </button>
            <button 
              className="md:hidden p-2 text-charcoal hover:text-accent-500"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </motion.header>
      </div>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} links={links} />
    </>
  );
}
