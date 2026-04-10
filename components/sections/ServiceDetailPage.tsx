import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { company } from "@/lib/constants";
import type { ServiceDetail } from "@/data/services";
import { cn } from "@/lib/utils";
import { CheckCircle2, Phone } from "lucide-react";

type ServiceDetailPageProps = {
  detail: ServiceDetail;
};

export function ServiceDetailPage({ detail }: ServiceDetailPageProps) {
  const tel = company.phone.replace(/\s/g, "");
  const isRed = detail.redHero;

  return (
    <>
      <section
        className={cn(
          "relative overflow-hidden py-24 md:py-32",
          isRed ? "bg-destructive text-white" : "bg-primary text-white"
        )}
      >
        <div className="absolute inset-0 opacity-30">
          <Image
            src={detail.heroImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div
          className={cn("absolute inset-0", isRed ? "bg-destructive/85" : "bg-primary/90")}
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            items={[
              { label: "Startseite", href: "/" },
              { label: "Leistungen", href: "/leistungen" },
              { label: detail.navLabel },
            ]}
          />
          <h1 className="mt-8 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-5xl">
            {detail.h1}
          </h1>
          {detail.slug === "notdienst" ? (
            <div className="mt-8 space-y-4">
              <a
                href={`tel:${tel}`}
                className="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight md:text-5xl"
                aria-label={`Notdienst anrufen ${company.phone}`}
              >
                <Phone className="size-10 shrink-0 md:size-12" aria-hidden />
                {company.phone}
              </a>
              <p className="max-w-xl text-lg text-white/95">
                Wir sind in ca. 45 Minuten bei Ihnen vor Ort – abhängig von Verkehr und
                Einsatzlage. Bitte halten Sie die Hauptwasserzufuhr bereit.
              </p>
            </div>
          ) : (
            <p className="mt-6 max-w-2xl text-lg text-white/90">{detail.intro}</p>
          )}
        </div>
      </section>

      {detail.slug !== "notdienst" ? (
        <section className="bg-background py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-start md:px-6">
            <FadeInUp>
              <h2 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
                Leistungsumfang
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {detail.intro}
              </p>
              <ul className="mt-6 space-y-3">
                {detail.scope.map((s) => (
                  <li key={s} className="flex gap-3 text-foreground">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={detail.heroImage}
                  alt={`${detail.h1} – Referenzbild`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </FadeInUp>
          </div>
        </section>
      ) : (
        <section className="bg-background py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <FadeInUp>
              <h2 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
                Leistungsumfang Notdienst
              </h2>
              <p className="mt-4 text-muted-foreground">{detail.intro}</p>
              <ul className="mt-6 space-y-3">
                {detail.scope.map((s) => (
                  <li key={s} className="flex gap-3 text-foreground">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-heading text-xl font-semibold text-foreground">
                Erste Hilfe bei Rohrbruch &amp; Wasserschaden
              </h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-muted-foreground">
                <li>Hauptwasserhahn schließen und betroffene Räume sichern.</li>
                <li>Strom in betroffenen Bereichen abschalten, wenn Wasser nahe Steckdosen gelangt.</li>
                <li>Stehendes Wasser abführen, Möbel anheben, Lüften.</li>
                <li>Notdienst unter {company.phone} anrufen – wir koordinieren den Einsatz.</li>
              </ol>
            </FadeInUp>
          </div>
        </section>
      )}

      {detail.extraBlocks === "emergency" ? (
        <section className="border-y border-border bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <FadeInUp>
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Notfall-Checkliste
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  "Ruhig bleiben und Ursache eingrenzen",
                  "Hauptabsperrventil finden und schließen",
                  "Leckage mit Tüchern abfangen",
                  "Versicherung informieren bei größeren Schäden",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-destructive" />
                    <span className="text-foreground">{t}</span>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>
        </section>
      ) : null}

      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-2xl font-semibold text-foreground md:text-3xl">
              Häufige Fragen
            </h2>
          </FadeInUp>
          <Accordion className="mt-8 w-full" defaultValue={[]}>
            {detail.faq.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h2 className="text-center font-heading text-2xl font-semibold text-foreground md:text-3xl">
              Preise &amp; Leistungspakete
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
              Alle Angaben verstehen sich als Richtwerte; verbindlich wird ein individuelles
              Angebot nach Bestandsaufnahme.
            </p>
          </FadeInUp>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {detail.packages.map((p) => (
              <Card
                key={p.name}
                className={cn(
                  "rounded-2xl border shadow-lg",
                  p.highlighted && "border-primary ring-2 ring-primary/30"
                )}
              >
                <CardHeader>
                  <CardTitle className="font-heading text-xl">{p.name}</CardTitle>
                  <p className="text-lg font-semibold text-primary">{p.priceHint}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        className={cn(
          "py-14 md:py-16",
          isRed ? "bg-destructive/10" : "bg-primary/10"
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center md:px-6">
          <h2 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
            Jetzt Angebot anfordern
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Wir melden uns zeitnah mit einem unverbindlichen Angebot oder einem Termin für die
            Vor-Ort-Besichtigung.
          </p>
          <Link
            href="/kontakt"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-12 rounded-xl px-10 shadow-lg"
            )}
          >
            Zur Kontaktseite
          </Link>
        </div>
      </section>
    </>
  );
}
