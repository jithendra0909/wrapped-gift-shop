import { siteConfig } from "@/data/site-config";
import type { Product } from "@/data/products";

export function buildWhatsAppLink(product: Product | undefined, audienceLabel: string): string {
  let message = "";
  
  if (product) {
    message = `Hi! I'm interested in ordering:\nProduct: ${product.name}\n\nProduct ID: ${product.id}\n\nPrice: Rs.${product.price}\n\nCustomer Type: ${audienceLabel}\nPlease share availability and next steps. Thank you!`;
  } else {
    message = `Hi! I'd like to know more about your gifts.\n\nCustomer Type: ${audienceLabel}\nPlease help me out. Thank you!`;
  }
  
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.businessWhatsAppNumber}?text=${encoded}`;
}
