"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Siren, X, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

export function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        exit={{ y: -100 }}
        className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-red-600 to-red-500 text-white py-2.5 px-4"
      >
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Siren className="h-5 w-5 animate-pulse shrink-0" />
            <p className="text-sm font-medium">
              <span className="hidden sm:inline">Dental Emergency? </span>
              Call us now:{" "}
              <a
                href={clinic.phoneHref}
                className="underline font-bold hover:text-white/90"
              >
                {clinic.phone}
              </a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={clinic.phoneHref}
              className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-sm font-medium transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <button
              onClick={() => setDismissed(true)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
              aria-label="Dismiss emergency banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
