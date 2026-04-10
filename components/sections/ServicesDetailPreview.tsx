"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { images } from "@/lib/images";

const items = [
  {
    title: "Heizung",
    href: "/leistungen/heizung",
    image: images.heizung,
    alt: "Moderne Heizungstechnik im Heizungskeller",
  },
  {
    title: "Sanitär",
    href: "/leistungen/sanitaer",
    image: images.sanitaer,
    alt: "Hochwertiges Bad und Sanitärinstallation",
  },
  {
    title: "Klima",
    href: "/leistungen/klima",
    image: images.klima,
    alt: "Klimaanlage an der Gebäudefassade",
  },
];

export function ServicesDetailPreview() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <FadeInUp>
          <h2 className="mb-4 text-center font-heading text-3xl font-bold text-foreground md:text-[40px]">
            Kompetenz in allen Bereichen
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Ob neue Heizung, barrierefreies Bad oder effiziente Kühlung – wir liefern
            durchdachte Lösungen für Ihr Zuhause.
          </p>
        </FadeInUp>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              <Link href={item.href} className="block aspect-[4/5]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="mt-2 inline-block text-sm font-medium text-white/90 underline-offset-4 group-hover:underline">
                    Zur Leistung
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
