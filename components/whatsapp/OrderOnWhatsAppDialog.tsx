"use client";

import { Product } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { AudienceOptionCard } from "./AudienceOptionCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

interface OrderOnWhatsAppDialogProps {
  product?: Product; // undefined means generic inquiry
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderOnWhatsAppDialog({ product, open, onOpenChange }: OrderOnWhatsAppDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const handleSelect = (audienceLabel: string) => {
    const url = buildWhatsAppLink(product, audienceLabel);
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp...");
    onOpenChange(false);
  };

  const Content = () => (
    <div className="flex flex-col gap-6 py-4">
      {product && (
        <div className="flex items-center gap-4 p-4 bg-cream-50 rounded-xl border border-border">
          <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
            <Image src={product.images[0].src} alt={product.images[0].alt} fill className="object-cover" />
          </div>
          <div>
            <h4 className="font-medium text-sm line-clamp-2">{product.name}</h4>
            <p className="text-accent-600 font-semibold mt-1">{formatPrice(product.price, product.currency)}</p>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {siteConfig.audiences.map((audience) => (
          <AudienceOptionCard
            key={audience.id}
            id={audience.id}
            label={audience.label}
            onClick={() => handleSelect(audience.label)}
          />
        ))}
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[700px] border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-center">Who's ordering today?</DialogTitle>
            <DialogDescription className="text-center">
              Are you a student or an outside customer?
            </DialogDescription>
          </DialogHeader>
          <Content />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle className="font-display text-2xl">Who's ordering today?</DrawerTitle>
          <DrawerDescription>
            Are you a student or an outside customer?
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 overflow-y-auto max-h-[70vh] pb-4">
          <Content />
        </div>
        <DrawerFooter className="pt-2">
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
