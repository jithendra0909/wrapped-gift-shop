import { FadeIn } from "@/components/motion/FadeIn";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream-50 pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <FadeIn className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-charcoal mb-6">Our Story</h1>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            We believe that every gift should tell a story. Here is ours.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <Image 
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800" 
                alt="Wrapping gifts" 
                fill 
                className="object-cover"
              />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.4} className="flex flex-col gap-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">It started with a simple idea.</h2>
            <p className="text-lg text-charcoal/70 leading-relaxed">
              Finding the perfect gift shouldn't be stressful, and receiving one should feel like magic. We started Wrapped because we wanted to bring back the joy of intentional gifting.
            </p>
            <p className="text-lg text-charcoal/70 leading-relaxed">
              Every item in our collection is carefully curated, tested, and chosen for its quality and ability to bring a smile. From the ribbon we use to the handwritten notes, we sweat the small stuff so you don't have to.
            </p>
          </FadeIn>
        </div>

      </div>
    </div>
  );
}
