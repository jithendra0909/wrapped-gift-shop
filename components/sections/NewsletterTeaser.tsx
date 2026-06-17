"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FadeIn } from "@/components/motion/FadeIn";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export function NewsletterTeaser() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success("Thank you for subscribing! We'll be in touch soon.");
    form.reset();
  }

  return (
    <section className="py-24 bg-cream-50">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Join the Inner Circle</h2>
          <p className="text-charcoal/60 text-lg mb-10 max-w-xl mx-auto">
            Subscribe to our newsletter for early access to new collections, exclusive discounts, and gifting inspiration.
          </p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative">
            <div className="flex-1 text-left relative">
              <Input
                {...form.register("email")}
                placeholder="Enter your email"
                className="w-full h-12 bg-white rounded-full px-6 border-border focus-visible:ring-accent-500 text-charcoal"
                disabled={form.formState.isSubmitting}
              />
              {form.formState.errors.email && (
                <span className="absolute -bottom-6 left-4 text-xs text-destructive">
                  {form.formState.errors.email.message}
                </span>
              )}
            </div>
            <button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="h-12 px-8 rounded-full bg-charcoal text-white font-medium hover:bg-accent-500 transition-colors shrink-0 disabled:opacity-50"
            >
              Subscribe
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
