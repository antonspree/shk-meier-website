import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { serviceSummaries } from "@/data/services";
import { images } from "@/lib/images";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Leistungen – Sanitär, Heizung, Klima",
  description:
    "Übersicht aller SHK-Leistungen in Berlin: Sanitär, Heizung, Klima und 24/7-Notdienst. Jetzt informieren und Termin vereinbaren.",
  path: "/leistungen",
  keywords: ["SHK Leistungen", "Sanitär Heizung Klima Berlin", "Notdienst"],
});

export default function LeistungenPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary py-20 text-white md:py-28">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={images.heroHome}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-primary/90" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">Unsere Leistungen</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Von der Installation bis zur Wartung – ein Ansprechpartner für Sanitär, Heizung,
              Klima und Notfall.
            </p>
          </FadeInUp>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {serviceSummaries.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/kontakt"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-xl px-8")}
            >
              Beratung anfragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
