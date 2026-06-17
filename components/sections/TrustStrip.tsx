"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Gift, Truck, MessageCircle, Star } from "lucide-react";

const markers = [
  { icon: MessageCircle, label: "Fast WhatsApp Response" },
  { icon: Gift, label: "Signature Ribbon Wrapping" },
  { icon: Truck, label: "Campus & Bulk Delivery" },
];

export function TrustStrip() {
  return (
    <section className="py-8 border-y border-border bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {markers.map((marker, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} className="flex items-center gap-3">
              <div className="p-2 bg-cream-50 rounded-full text-accent-500">
                <marker.icon className="w-5 h-5" />
              </div>
              <span className="text-sm md:text-base font-medium text-charcoal/80">
                {marker.label}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
