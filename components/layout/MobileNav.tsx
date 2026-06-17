"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { siteConfig } from "@/data/site-config";
import Link from "next/link";
import { motion } from "framer-motion";
import { InstagramIcon, FacebookIcon } from "@/components/illustrations/SocialIcons";

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onOpenChange, links }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[400px] flex flex-col bg-cream-50">
        <SheetHeader className="text-left pb-8">
          <SheetTitle className="font-display text-3xl">{siteConfig.brandName}</SheetTitle>
        </SheetHeader>
        
        <nav className="flex flex-col gap-6 flex-1">
          {links.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : -20 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link
                href={link.href}
                className="text-2xl font-medium text-charcoal hover:text-accent-500 transition-colors"
                onClick={() => onOpenChange(false)}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="pt-8 border-t border-border flex items-center justify-center gap-6">
          <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="p-3 bg-white rounded-full text-charcoal hover:text-accent-500 hover:scale-110 transition-all">
            <InstagramIcon className="w-6 h-6" />
          </a>
          <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" className="p-3 bg-white rounded-full text-charcoal hover:text-accent-500 hover:scale-110 transition-all">
            <FacebookIcon className="w-6 h-6" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
