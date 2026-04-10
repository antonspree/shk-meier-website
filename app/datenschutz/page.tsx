import { buildMetadata } from "@/lib/seo";
import { company } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Datenschutzerklärung",
  description:
    "Informationen zur Verarbeitung personenbezogener Daten bei MusterSHK GmbH gemäß DSGVO und BDSG.",
  path: "/datenschutz",
  keywords: ["Datenschutz", "DSGVO", "MusterSHK"],
});

export default function DatenschutzPage() {
  return (
    <div className="bg-background py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          Datenschutzerklärung
        </h1>
        <div className="prose prose-slate mt-10 max-w-none text-muted-foreground">
          <p>
            Wir freuen uns über Ihr Interesse an unserer Website. Der Schutz Ihrer personenbezogenen
            Daten ist uns wichtig. Nachfolgend informieren wir Sie über die Verarbeitung Ihrer Daten
            gemäß Art. 13 und 14 Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz
            (BDSG).
          </p>

          <h2 className="font-heading text-xl font-semibold text-foreground">
            1. Verantwortlicher
          </h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            <br />
            {company.name}
            <br />
            {company.address}
            <br />
            E-Mail: {company.email}
            <br />
            Telefon: {company.phone}
          </p>
          <p>
            Sofern ein Datenschutzbeauftragter benannt wurde (Platzhalter): Sie erreichen diesen
            unter der oben genannten Anschrift oder per E-Mail mit dem Zusatz „Datenschutz“.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            2. Hosting und Server-Logfiles
          </h2>
          <p>
            Diese Website wird bei einem Hosting-Anbieter betrieben (Platzhalter: Name und Land des
            Hosting-Anbieters). Dabei können automatisch Informationen in sogenannten Server-Logfiles
            gespeichert werden, z. B. Browsertyp, verwendetes Betriebssystem, Referrer URL,
            Hostname, Uhrzeit der Serveranfrage und IP-Adresse. Die Verarbeitung erfolgt zur
            Bereitstellung und Sicherheit der Website auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            3. Kontaktformular und E-Mail
          </h2>
          <p>
            Wenn Sie uns per Kontaktformular oder E-Mail kontaktieren, werden die von Ihnen
            mitgeteilten Daten (z. B. Name, E-Mail-Adresse, Telefonnummer, Inhalt der Nachricht)
            zur Bearbeitung der Anfrage verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
            (vorvertragliche Maßnahmen bzw. Vertrag) bzw. Art. 6 Abs. 1 lit. f DSGVO (allgemeine
            Anfragen). Die Daten werden gelöscht, sobald die Speicherung nicht mehr erforderlich ist,
            sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            4. Cookies und Einwilligung
          </h2>
          <p>
            Sofern wir nicht ausschließlich technisch notwendige Cookies einsetzen, holen wir Ihre
            Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO ein (Platzhalter – an Cookie-Banner
            anpassen). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
            widerrufen.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            5. Empfänger und Auftragsverarbeitung
          </h2>
          <p>
            Eine Weitergabe an Dritte findet nur statt, wenn dies zur Vertragserfüllung erforderlich
            ist, wir gesetzlich dazu verpflichtet sind oder Sie eingewilligt haben. Mit
            Dienstleistern, die in unserem Auftrag personenbezogene Daten verarbeiten, schließen wir
            Auftragsverarbeitungsverträge gemäß Art. 28 DSGVO (Platzhalter).
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            6. Speicherdauer
          </h2>
          <p>
            Personenbezogene Daten werden nur so lange gespeichert, wie dies für die jeweiligen Zwecke
            erforderlich ist oder gesetzliche Aufbewahrungsfristen dies erfordern.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            7. Ihre Rechte
          </h2>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO),
            Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO),
            Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung
            (Art. 21 DSGVO), soweit die Voraussetzungen vorliegen. Außerdem haben Sie das Recht,
            eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen.
          </p>
          <p>
            Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren
            (Art. 77 DSGVO). Zuständig ist die Aufsichtsbehörde Ihres Bundeslandes bzw. die für den
            Verantwortlichen zuständige Behörde.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-foreground">
            8. Änderungen
          </h2>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den
            aktuellen rechtlichen Anforderungen entspricht oder Änderungen unserer Leistungen
            umsetzt. Für Ihren erneuten Besuch gilt die jeweils neue Fassung.
          </p>
        </div>
      </div>
    </div>
  );
}
