"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { company } from "@/lib/constants";

export function EmergencyCallButton() {
  const tel = company.phone.replace(/\s/g, "");
  return (
    <motion.a
      href={`tel:${tel}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-xl bg-destructive px-4 py-3 text-sm font-bold text-white shadow-lg md:bottom-8 md:right-8 md:px-5 md:text-base"
      aria-label={`Notfall anrufen: ${company.phone}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      animate={{ scale: [1, 1.04, 1] }}
      transition={{
        repeat: Infinity,
        repeatDelay: 2.5,
        duration: 0.9,
        ease: "easeInOut",
      }}
    >
      <Phone className="size-5 shrink-0" aria-hidden />
      <span className="hidden sm:inline">Notfall anrufen</span>
      <span className="sm:hidden">Notfall</span>
    </motion.a>
  );
}
