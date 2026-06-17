export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "How do I place an order?",
    answer: "Simply browse our catalog, click 'Order on WhatsApp' on the product you like, and tell us who you are. We'll finalize the details, payment, and delivery right in the chat."
  },
  {
    question: "Do you offer custom gift wrapping?",
    answer: "Yes! Every order comes with our signature premium wrapping, but we can customize colors and add handwritten notes upon request."
  },
  {
    question: "Do you deliver to college campuses?",
    answer: "Absolutely. We have special delivery arrangements and discounts for bulk orders to College A and College B."
  },
  {
    question: "How long does delivery take?",
    answer: "For standard items, we deliver within 2-3 business days. Personalized items may take 5-7 business days to craft with care."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI, Bank Transfers, and major credit/debit cards via secure payment links shared on WhatsApp once your order is confirmed."
  }
];
