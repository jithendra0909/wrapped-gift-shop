import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-cream-50">
      <Loader2 className="w-12 h-12 text-accent-500 animate-spin mb-4" />
      <p className="text-charcoal/60 font-medium">Preparing something special...</p>
    </div>
  );
}
