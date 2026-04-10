"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FadeInUp } from "@/components/animations/FadeInUp";

const stats = [
  { label: "Projekte", value: 500, suffix: "+" },
  { label: "Jahre Erfahrung", value: 20, suffix: "+" },
  { label: "Kundenzufriedenheit", value: 98, suffix: "%" },
  { label: "Erreichbarkeit", value: 24, suffix: "/7" },
];

function AnimatedNumber({
  value,
  suffix,
  started,
}: {
  value: number;
  suffix: string;
  started: boolean;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf: number;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);
  return (
    <span className="font-heading text-4xl font-bold text-white md:text-5xl">
      {suffix === "%" ? `${n}${suffix}` : `${n}${suffix}`}
    </span>
  );
}

export function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} className="bg-primary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <FadeInUp>
          <h2 className="sr-only">Kennzahlen</h2>
        </FadeInUp>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className="mb-2 flex justify-center">
                <AnimatedNumber value={s.value} suffix={s.suffix} started={inView} />
              </div>
              <p className="text-sm font-medium text-white/85">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
