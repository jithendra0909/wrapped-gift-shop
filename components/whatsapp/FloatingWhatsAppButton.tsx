"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { OrderOnWhatsAppDialog } from "./OrderOnWhatsAppDialog";

export function FloatingWhatsAppButton() {
  const [showButton, setShowButton] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    // Delay entrance by 1s
    const timer = setTimeout(() => setShowButton(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showButton && !dialogOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-40 flex flex-col items-center justify-center"
          >
            {/* Pulsing ring animation is handled via Tailwind custom keyframes or Framer Motion */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-[#25D366] rounded-full z-[-1]"
            />
            
            <button
              onClick={() => setDialogOpen(true)}
              className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
              aria-label="Chat with us on WhatsApp"
            >
              <MessageCircle className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <OrderOnWhatsAppDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
