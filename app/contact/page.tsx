import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/data/site-config";
import { faqs } from "@/data/faq";
import { MessageCircle, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <FadeIn className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-charcoal mb-6">Get in Touch</h1>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            Have a question about an order, a custom requirement, or bulk gifting? We're here to help.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <FadeIn delay={0.1} className="bg-cream-50 p-8 rounded-2xl text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-full flex items-center justify-center mb-6">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-charcoal">WhatsApp</h3>
            <p className="text-charcoal/60 mb-6">Fastest response time.</p>
            <a 
              href={`https://wa.me/${siteConfig.businessWhatsAppNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-auto px-6 py-2 bg-[#25D366] text-white font-medium rounded-full hover:bg-[#20bd5a] transition-colors"
            >
              Chat Now
            </a>
          </FadeIn>

          <FadeIn delay={0.2} className="bg-cream-50 p-8 rounded-2xl text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-full flex items-center justify-center mb-6">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-charcoal">Email</h3>
            <p className="text-charcoal/60 mb-6">For corporate inquiries.</p>
            <a 
              href={`mailto:${siteConfig.email}`}
              className="mt-auto text-accent-500 font-medium hover:text-accent-600 transition-colors"
            >
              {siteConfig.email}
            </a>
          </FadeIn>

          <FadeIn delay={0.3} className="bg-cream-50 p-8 rounded-2xl text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-full flex items-center justify-center mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-charcoal">Hours</h3>
            <p className="text-charcoal/60 mb-6">When we're online.</p>
            <p className="mt-auto font-medium text-charcoal">
              {siteConfig.businessHours}
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <h2 className="font-display text-3xl font-bold text-charcoal mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-border pb-6">
                <h4 className="font-bold text-lg text-charcoal mb-3">{faq.question}</h4>
                <p className="text-charcoal/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
