import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CollegeSpecialsBanner } from "@/components/sections/CollegeSpecialsBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { NewsletterTeaser } from "@/components/sections/NewsletterTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <HowItWorks />
      <CollegeSpecialsBanner />
      <Testimonials />
      <GalleryStrip />
      <NewsletterTeaser />
    </>
  );
}
