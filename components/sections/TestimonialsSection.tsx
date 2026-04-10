"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { FadeInUp } from "@/components/animations/FadeInUp";

const testimonials = [
  {
    name: "Sabine M.",
    city: "Berlin-Pankow",
    text: "Von der Beratung bis zur Übergabe lief alles transparent. Die Heizungsmodernisierung war pünktlich und sauber – absolut empfehlenswert.",
  },
  {
    name: "Thomas K.",
    city: "Berlin-Mitte",
    text: "Notdienst nach Rohrbruch: schnell da, freundlich und professionell. Schaden wurde minimiert, Reparatur am nächsten Tag fertig.",
  },
  {
    name: "Familie Öztürk",
    city: "Berlin-Lichtenberg",
    text: "Unser neues Bad wurde termingerecht fertig. Festpreis eingehalten, gute Erreichbarkeit – genau das, was man braucht.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <FadeInUp>
          <h2 className="mb-4 text-center font-heading text-3xl font-bold text-foreground md:text-[40px]">
            Das sagen unsere Kundinnen und Kunden
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Echte Erfahrungen aus Projekten in Berlin und Umgebung.
          </p>
        </FadeInUp>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full rounded-2xl border shadow-lg">
                <CardContent className="flex flex-col gap-4 p-6 md:p-8">
                  <div className="flex gap-1 text-amber-500" aria-label="5 von 5 Sternen">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-5 fill-current" aria-hidden />
                    ))}
                  </div>
                  <p className="flex-1 text-base leading-relaxed text-muted-foreground">
                    „{t.text}“
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.city}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
