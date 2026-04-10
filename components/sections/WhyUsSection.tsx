import Image from "next/image";
import { Check } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { images } from "@/lib/images";

const usps = [
  "Festpreisgarantie bei definierten Leistungspaketen",
  "Qualifizierte Fachkräfte und Meisterbetrieb",
  "Schnelle Reaktionszeit – auch im Notdienst",
  "Sauber & pünktlich auf der Baustelle",
  "Kostenlose Erstberatung vor Ort",
];

export function WhyUsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center md:gap-16 md:px-6">
        <FadeInUp>
          <h2 className="mb-6 font-heading text-3xl font-bold text-foreground md:text-[40px] md:leading-tight">
            Warum MusterSHK?
          </h2>
          <p className="mb-8 text-base leading-relaxed text-muted-foreground">
            Wir verbinden handwerkliche Präzision mit ehrlicher Beratung. So behalten Sie Kosten
            und Zeit im Griff – ohne Überraschungen bei der Abrechnung.
          </p>
          <ul className="space-y-4">
            {usps.map((u) => (
              <li key={u} className="flex gap-3 text-foreground">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-4" aria-hidden />
                </span>
                <span className="text-base leading-relaxed">{u}</span>
              </li>
            ))}
          </ul>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={images.tradesman}
              alt="Professioneller Handwerker bei der Installation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
