"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type FadeInUpProps = HTMLMotionProps<"div"> & {
  className?: string;
  delay?: number;
};

export function FadeInUp({
  className,
  children,
  delay = 0,
  ...props
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      viewport={{ once: true, margin: "-100px" }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
