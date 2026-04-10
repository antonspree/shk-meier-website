import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { companyTimeline, teamMembers } from "@/data/team";
import { Award, Handshake, Leaf, Shield } from "lucide-react";

export const metadata = buildMetadata({
  title: "Über uns – Team & Geschichte",
  description:
    "Lernen Sie MusterSHK kennen: Team, Firmengeschichte und Werte – Meisterbetrieb SHK in Berlin.",
  path: "/ueber-uns",
  keywords: ["Über uns SHK", "Meisterbetrieb Berlin", "Team Klempner"],
});

const values = [
  {
    icon: Shield,
    title: "Zuverlässigkeit",
    text: "Wir halten Zusagen ein – bei Terminen, Festpreisen und Qualität.",
  },
  {
    icon: Handshake,
    title: "Partnerschaft",
    text: "Transparente Kommunikation und gemeinsame Entscheidungen mit unseren Kundinnen und Kunden.",
  },
  {
    icon: Award,
    title: "Handwerk",
    text: "Ausgebildete Fachkräfte und kontinuierliche Weiterbildung für moderne Anlagentechnik.",
  },
  {
    icon: Leaf,
    title: "Effizienz",
    text: "Wir empfehlen Lösungen, die langfristig Ressourcen schonen und Betriebskosten senken.",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">Über uns</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Ein eingespieltes Team, klare Prozesse und Leidenschaft für saubere Installationen.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-[40px]">
              Unser Team
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
              Ansprechpartnerinnen und Ansprecher für Beratung, Planung und Ausführung.
            </p>
          </FadeInUp>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {teamMembers.map((m, i) => (
              <FadeInUp key={m.name} delay={i * 0.08}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={m.image}
                      alt={`Portrait ${m.name}, ${m.role}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-foreground">{m.name}</h3>
                    <p className="text-sm font-medium text-primary">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-[40px]">
              Firmengeschichte
            </h2>
          </FadeInUp>
          <ol className="mt-12 space-y-8 border-l-2 border-primary/30 pl-8">
            {companyTimeline.map((e, i) => (
              <FadeInUp key={e.year} delay={i * 0.05}>
                <li className="relative">
                  <span className="absolute -left-[calc(2rem+5px)] top-1 flex size-3 rounded-full bg-primary" />
                  <p className="text-sm font-bold text-primary">{e.year}</p>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{e.title}</h3>
                  <p className="mt-1 text-muted-foreground">{e.text}</p>
                </li>
              </FadeInUp>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-[40px]">
              Zertifikate &amp; Partner
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
              Auszug aus Kooperationen und Qualifikationen (Platzhaltergrafiken).
            </p>
          </FadeInUp>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 opacity-80">
            <svg width="120" height="48" viewBox="0 0 120 48" aria-hidden className="text-muted-foreground">
              <rect width="120" height="48" rx="8" fill="currentColor" fillOpacity="0.12" />
              <text x="60" y="29" textAnchor="middle" className="fill-foreground text-xs font-semibold">
                Partner A
              </text>
            </svg>
            <svg width="120" height="48" viewBox="0 0 120 48" aria-hidden className="text-muted-foreground">
              <rect width="120" height="48" rx="8" fill="currentColor" fillOpacity="0.12" />
              <text x="60" y="29" textAnchor="middle" className="fill-foreground text-xs font-semibold">
                Zertifikat B
              </text>
            </svg>
            <svg width="120" height="48" viewBox="0 0 120 48" aria-hidden className="text-muted-foreground">
              <rect width="120" height="48" rx="8" fill="currentColor" fillOpacity="0.12" />
              <text x="60" y="29" textAnchor="middle" className="fill-foreground text-xs font-semibold">
                Innung C
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-3xl font-bold md:text-[40px]">
              Unsere Werte
            </h2>
          </FadeInUp>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <FadeInUp key={v.title} delay={i * 0.06}>
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <v.icon className="size-8 text-white" aria-hidden />
                  <h3 className="mt-4 font-heading text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-white/85">{v.text}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
