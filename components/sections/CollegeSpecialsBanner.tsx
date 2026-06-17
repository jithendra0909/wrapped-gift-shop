"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { GraduationCap, BookOpen, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site-config";

export function CollegeSpecialsBanner() {
  const handleCollegeClick = (label: string) => {
    const url = buildWhatsAppLink(undefined, label);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-24 bg-accent-700 text-cream-50 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">College & Bulk Specials</h2>
          <p className="text-cream-50/80 text-lg max-w-2xl mx-auto">
            Organizing freshers kits, farewell hampers, or society giveaways? We offer special rates and tailored curation for bulk campus orders.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* College A Card */}
          <FadeIn delay={0.1}>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-colors flex flex-col h-full">
              <div className="p-4 bg-white/10 rounded-full w-fit mb-6">
                <GraduationCap className="w-8 h-8 text-cream-50" />
              </div>
              <h3 className="text-2xl font-bold mb-3">VIIT Specials</h3>
              <p className="text-cream-50/70 mb-8 flex-1">
                Vignan's Institute of Information Technology.<br/>
                Exclusive bulk discounts for societies, hostel deliveries, and custom university merchandise combos.
              </p>
              <button
                onClick={() => handleCollegeClick(siteConfig.audiences[0].label)}
                className="w-full py-4 bg-white text-accent-700 font-bold rounded-full hover:bg-cream-100 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                Inquire for VIIT
              </button>
            </div>
          </FadeIn>

          {/* College B Card */}
          <FadeIn delay={0.2}>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-colors flex flex-col h-full">
              <div className="p-4 bg-white/10 rounded-full w-fit mb-6">
                <BookOpen className="w-8 h-8 text-cream-50" />
              </div>
              <h3 className="text-2xl font-bold mb-3">VIEW Specials</h3>
              <p className="text-cream-50/70 mb-8 flex-1">
                Vignan's Institute of Management and Technology for Women.<br/>
                Tailored care packages for exams, farewell memorabilia, and quick campus deliveries.
              </p>
              <button
                onClick={() => handleCollegeClick(siteConfig.audiences[1].label)}
                className="w-full py-4 bg-white text-accent-700 font-bold rounded-full hover:bg-cream-100 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                Inquire for VIEW
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
