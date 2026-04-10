import { buildMetadata } from "@/lib/seo";
import { company } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Impressum",
  description:
    "Impressum der MusterSHK GmbH, Berlin – Angaben gemäß § 5 TMG und Hinweis zur Streitbeilegung.",
  path: "/impressum",
  keywords: ["Impressum", "MusterSHK"],
});

export default function ImpressumPage() {
  return (
    <div className="bg-background py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-heading text-4xl font-bold text-foreground">Impressum</h1>
        <div className="prose prose-slate mt-10 max-w-none text-muted-foreground">
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Angaben gemäß § 5 TMG
          </h2>
          <p>
            {company.name}
            <br />
            {company.address}
            <br />
            Deutschland
          </p>
          <p>
            <strong className="text-foreground">Vertreten durch:</strong> Geschäftsführung
            (Platzhalter – Name eintragen)
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">Kontakt</h2>
          <p>
            Telefon: {company.phone}
            <br />
            E-Mail: {company.email}
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Registereintrag
          </h2>
          <p>
            Eintragung im Handelsregister.
            <br />
            Registergericht: Amtsgericht Berlin-Charlottenburg (Platzhalter)
            <br />
            Registernummer: HRB XXXXX (Platzhalter)
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Umsatzsteuer-ID
          </h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE123456789
            (Platzhalter)
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Berufsbezeichnung und berufsrechtliche Regelungen
          </h2>
          <p>
            Berufsbezeichnung: SHK-Meisterbetrieb (Bundesrepublik Deutschland).
            <br />
            Zuständige Kammer: Handwerkskammer Berlin (Platzhalter).
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            EU-Streitschlichtung
          </h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
            <a
              href="https://ec.europa.eu/consumers/odr/"
              className="text-primary underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
            . Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Verbraucherstreitbeilegung / Universalschlichtungsstelle
          </h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen (Platzhalter – ggf. anpassen).
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Haftung für Inhalte
          </h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten
            nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
            Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
            Tätigkeit hinweisen.
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            Haftung für Links
          </h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
            Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
            übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
            Betreiber der Seiten verantwortlich.
          </p>
          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
            dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
            Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung
            des jeweiligen Autors bzw. Erstellers.
          </p>
        </div>
      </div>
    </div>
  );
}
