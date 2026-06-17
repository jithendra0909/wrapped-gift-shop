export interface Testimonial {
  id: string;
  name: string;
  avatarUrl?: string;
  quote: string;
  rating: number; // 0-5
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Aisha M.",
    quote: "The personalized hamper I ordered for my sister's wedding was absolutely stunning. The attention to detail is unmatched!",
    rating: 5,
  },
  {
    id: "t2",
    name: "Rohan S.",
    quote: "Wrapped made corporate gifting so easy. The team loved their welcome kits, and the packaging felt incredibly premium.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Priya K.",
    quote: "I've ordered from Wrapped three times now. It's my go-to for birthdays. The handwritten notes add such a special touch.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Vikram D.",
    quote: "Ordering via WhatsApp was a breeze. They helped me pick the right gift and even customized the ribbon color.",
    rating: 4,
  },
  {
    id: "t5",
    name: "Neha P.",
    quote: "The jewelry combo arrived right on time and looked exactly like the photos. My best friend was in tears!",
    rating: 5,
  },
  {
    id: "t6",
    name: "Arjun R.",
    quote: "College bulk ordering can be a mess, but Wrapped handled our farewell gifts flawlessly. Highly recommend for bulk orders.",
    rating: 5,
  }
];
