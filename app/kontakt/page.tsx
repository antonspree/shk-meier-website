import { buildMetadata } from "@/lib/seo";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { ContactForm } from "@/components/sections/ContactForm";
import { GoogleMap } from "@/components/sections/GoogleMap";
import { company } from "@/lib/constants";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = buildMetadata({
  title: "Kontakt & Anfrage",
  description:
    "Kontaktieren Sie MusterSHK GmbH in Berlin: Telefon, E-Mail, Formular & Anfahrt. Schnelle Rückmeldung zu Sanitär, Heizung und Klima.",
  path: "/kontakt",
  keywords: ["Kontakt SHK Berlin", "Angebot anfragen", "Termin Klempner"],
});

export default function KontaktPage() {
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">Kontakt</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Wir freuen uns auf Ihre Nachricht – persönlich, telefonisch oder über das Formular.
            </p>
          </FadeInUp>
        </div>
      </section>
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2 md:px-6">
          <FadeInUp>
            <h2 className="sr-only">Kontaktformular</h2>
            <ContactForm />
          </FadeInUp>
          <div>
            <FadeInUp delay={0.05}>
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Kontaktdaten
              </h2>
              <ul className="mt-6 space-y-4 text-muted-foreground">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span>
                    <span className="font-medium text-foreground">{company.name}</span>
                    <br />
                    {company.address}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-5 shrink-0 text-primary" aria-hidden />
                  <a
                    href={`tel:${company.phone.replace(/\s/g, "")}`}
                    className="font-medium text-foreground hover:underline"
                  >
                    {company.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-5 shrink-0 text-primary" aria-hidden />
                  <a href={`mailto:${company.email}`} className="hover:underline">
                    {company.email}
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-sm">
                <span className="font-medium text-foreground">Öffnungszeiten:</span>
                <br />
                {company.openingHours}
              </p>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <h2 className="mt-10 font-heading text-2xl font-semibold text-foreground">
                Anfahrt
              </h2>
              <div className="mt-4 overflow-hidden">
                <GoogleMap />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}
