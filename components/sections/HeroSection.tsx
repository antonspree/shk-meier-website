"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/lib/constants";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

const trustItems = [
  "24/7 Notdienst",
  "Festpreisgarantie",
  "TÜV-zertifiziert",
  "500+ Projekte",
];

const titleWords =
  "Ihr zuverlässiger SHK-Fachbetrieb – Sanitär, Heizung, Klima".split(" ");

export function HeroSection() {
  const tel = company.phone.replace(/\s/g, "");
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={images.heroHome}
        alt="Professioneller Klempner bei der Arbeit – SHK-Installation"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-24 pt-28 md:px-6 md:pb-32 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex w-fit items-center rounded-full bg-destructive px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg"
        >
          24/7 Notdienst
        </motion.div>
        <h1 className="mb-4 max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-[56px] lg:leading-[1.1]">
          {titleWords.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="mr-[0.25em] inline-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i + 0.2, duration: 0.5, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mb-10 max-w-2xl text-lg text-white/90 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Über 20 Jahre Erfahrung · Festpreisgarantie · 24/7 Notdienst
        </motion.p>
        <motion.div
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
        >
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-12 rounded-xl bg-primary px-8 text-base shadow-lg hover:bg-primary/90"
            )}
          >
            Jetzt Angebot anfragen
          </Link>
          <a
            href={`tel:${tel}`}
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "h-12 rounded-xl border-0 bg-destructive px-8 text-base font-semibold text-white shadow-lg hover:bg-destructive/90"
            )}
            aria-label={`Notdienst anrufen unter ${company.phone}`}
          >
            <Phone className="mr-2 size-5" aria-hidden />
            Notdienst: {company.phone}
          </a>
        </motion.div>
        <motion.div
          className="mt-14 grid gap-3 border-t border-white/20 pt-8 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          {trustItems.map((t) => (
            <div
              key={t}
              className="flex items-center gap-2 text-sm font-medium text-white/95"
            >
              <span className="text-emerald-400" aria-hidden>
                ✓
              </span>
              {t}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
