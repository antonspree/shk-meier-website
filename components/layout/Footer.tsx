import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, Wrench } from "lucide-react";
import { company } from "@/lib/constants";

const quickLinks = [
  { href: "/", label: "Startseite" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/leistungen/sanitaer", label: "Sanitär" },
  { href: "/leistungen/heizung", label: "Heizung" },
  { href: "/leistungen/klima", label: "Klima" },
  { href: "/leistungen/notdienst", label: "Notdienst" },
  { href: "/projekte", label: "Projekte" },
  { href: "/blog", label: "Blog" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="mb-4 flex items-center gap-2 font-heading text-lg font-bold text-foreground"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow">
                <Wrench className="size-5" aria-hidden />
              </span>
              MusterSHK
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ihr SHK-Meisterbetrieb in Berlin: Sanitär, Heizung und Klima – zuverlässig
              geplant, sauber montiert und mit Festpreisgarantie.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="MusterSHK auf LinkedIn (öffnet in neuem Tab)"
              >
                LinkedIn
                <ExternalLink className="size-4" aria-hidden />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="MusterSHK auf Facebook (öffnet in neuem Tab)"
              >
                Facebook
                <ExternalLink className="size-4" aria-hidden />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="MusterSHK auf Instagram (öffnet in neuem Tab)"
              >
                Instagram
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base font-semibold text-foreground">
              Schnelllinks
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base font-semibold text-foreground">
              Kontakt
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  {company.name}
                  <br />
                  {company.address}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="font-medium text-foreground hover:underline"
                  aria-label={`Telefon ${company.phone}`}
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:underline"
                  aria-label={`E-Mail ${company.email}`}
                >
                  {company.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm">
              <span className="font-medium text-foreground">Öffnungszeiten:</span>
              <br />
              {company.openingHours}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-border pt-8 text-xs text-muted-foreground">
          <span className="rounded-full border border-border px-3 py-1 font-medium">
            TÜV-geprüfte Arbeiten
          </span>
          <span className="rounded-full border border-border px-3 py-1 font-medium">
            Meisterbetrieb SHK
          </span>
          <span className="rounded-full border border-border px-3 py-1 font-medium">
            Mitglied Innung
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-foreground hover:underline">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-foreground hover:underline">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
