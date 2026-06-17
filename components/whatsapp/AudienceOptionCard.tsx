"use client";

import { motion } from "framer-motion";
import { GraduationCap, Building2, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface AudienceOptionCardProps {
  id: string;
  label: string;
  onClick: () => void;
}

export function AudienceOptionCard({ id, label, onClick }: AudienceOptionCardProps) {
  const getIcon = () => {
    if (id === "viit" || id === "view") return <GraduationCap className="w-8 h-8 text-accent-500" />;
    return <User className="w-8 h-8 text-accent-500" />;
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-6 gap-4",
        "bg-white border-2 border-border rounded-xl transition-colors",
        "hover:border-accent-500 hover:bg-accent-50/50",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
      )}
    >
      <div className="p-3 bg-cream-50 rounded-full">
        {getIcon()}
      </div>
      <span className="font-medium text-charcoal text-sm leading-tight">{label}</span>
    </motion.button>
  );
}
