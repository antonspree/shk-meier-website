import { images } from "@/lib/images";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: "Heizung" | "Sanitär" | "Klima" | "Notfall" | "Recht";
  image: string;
  imageAlt: string;
  paragraphs: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "heizung-wartung-zeichen",
    title: "Heizung wartet nicht – 5 Zeichen, dass Ihre Heizung gewartet werden muss",
    excerpt:
      "Ungewöhnliche Geräusche, längere Vorlaufzeiten und steigender Verbrauch: Diese Anzeichen sollten Sie ernst nehmen.",
    date: "2026-03-12",
    category: "Heizung",
    image: images.blogHeizung,
    imageAlt: "Heizungsanlage in einem Technikraum",
    paragraphs: [
      "Eine Heizung arbeitet zuverlässig im Hintergrund – bis plötzlich etwas hakt. Viele Probleme lassen sich vermeiden, wenn Sie frühzeitig reagieren. Die jährliche Wartung ist die Basis, doch auch zwischen den Terminen gibt es Signale, die auf Verschleiß oder Fehlfunktionen hinweisen.",
      "Typische Warnzeichen sind ungewöhnliche Brenngeräusche, kurzzeitiges Sieden in der Anlage oder eine deutlich längere Aufheizphase. Auch ein plötzlich höherer Energieverbrauch ohne geänderte Nutzung kann auf schleichende Verluste hindeuten.",
      "Sichtbarer Ruß oder eine instabile Flamme sollten Sie nicht ignorieren – hier ist schnelle Fachkraft gefragt. Ebenso problematisch sind häufige Nachfüllvorgänge bei Druck oder Wasser: Das deutet auf Undichtigkeiten oder einen defekten Druckhalter hin.",
      "Wenn Thermostate nicht mehr präzise regeln oder einzelne Heizkörper kalt bleiben, kann eine hydraulische Ungleichverteilung oder Verschmutzung vorliegen. Eine hydraulische Abstimmung oder eine Spülung kann Abhilfe schaffen.",
      "Unser Rat: Notieren Sie Auffälligkeiten und vereinbaren Sie bei Zweifeln einen Termin. So bleibt Ihre Anlage effizient, sicher und Sie vermeiden teure Folgeschäden.",
    ],
  },
  {
    slug: "wasserdruck-zu-schwach",
    title: "Wasserdruck zu schwach? Diese Ursachen können dahinterstecken",
    excerpt:
      "Von der Armatur bis zur Hauszuleitung: So finden Sie erste Hinweise und wann der Fachbetrieb nötig ist.",
    date: "2026-02-28",
    category: "Sanitär",
    image: images.blogWasser,
    imageAlt: "Wasserhahn und Waschbecken im Bad",
    paragraphs: [
      "Schwacher Wasserdruck ist im Alltag nervig – beim Duschen, Spülen oder Befüllen der Badewanne. Die Ursachen reichen von einfachen Verkalkungen bis zu komplexen Leitungsproblemen.",
      "Zuerst prüfen Sie, ob nur ein Verbraucher betroffen ist oder die gesamte Installation. Ist nur die Küchenarmatur betroffen, kann ein verkalkter Strahlregler oder ein Filter die Ursache sein. Hier hilft oft eine Reinigung oder der Austausch des Siebes.",
      "Betrifft es mehrere Entnahmestellen gleichzeitig, lohnt sich ein Blick auf den Hauswasserdruck und eventuelle Druckminderer. In Mehrfamilienhäusern können auch zeitgleiche Nutzungsspitzen den Druck kurzzeitig senken.",
      "Leckagen in der Installation, teilweise geschlossene Absperrorgane oder korrodierte Leitungen sind weitere typische Gründe. Auch defekte Pumpen in eigenen Brunnen- oder Regenwassersystemen können eine Rolle spielen.",
      "Wenn der Druck dauerhaft unter dem empfohlenen Bereich liegt oder Sie Undichtigkeiten vermuten, sollte ein Fachbetrieb die Anlage messen und bewerten. So vermeiden Sie Folgeschäden und erhalten klare Handlungsempfehlungen.",
    ],
  },
  {
    slug: "klimaanlage-vor-nachteile",
    title: "Klimaanlage sinnvoll? Vor- und Nachteile für den Einsatz im Privathaushalt",
    excerpt:
      "Komfort im Sommer, Investition und Betriebskosten: Eine sachliche Einordnung für Eigenheime und Wohnungen.",
    date: "2026-02-10",
    category: "Klima",
    image: images.blogKlima,
    imageAlt: "Klimaanlage an der Außenfassade eines Hauses",
    paragraphs: [
      "Klimaanlagen werden im Privathaushalt immer beliebter – nicht nur wegen steigender Sommertemperaturen, sondern auch wegen besserer Luftqualität durch Filterung und gezielte Entfeuchtung.",
      "Zu den Vorteilen zählen schnelles Herunterkühlen ausgewählter Räume, individuelle Regelung und moderne, leise Geräte. In Kombination mit Wärmepumpen-Technologie können manche Systeme auch heizen – ein Plus für das ganze Jahr.",
      "Auf der anderen Seite stehen Anschaffungskosten, laufender Strombedarf und die Notwendigkeit regelmäßiger Wartung. Die Außeneinheit benötigt Platz und sollte schalltechnisch sinnvoll platziert werden.",
      "In Mietwohnungen sind Eigentümerzustimmung und bauliche Voraussetzungen zu klären. Förderungen können je nach Auslegung variieren – informieren Sie sich zur aktuellen Rechtslage.",
      "Eine fundierte Entscheidung trifft man nach Bestandsaufnahme, Wärmebedarf und Nutzungsprofil. Wir beraten Sie gerne zu effizienten Systemen, die zu Ihrem Zuhause passen.",
    ],
  },
  {
    slug: "wasserrohrbruch-erste-schritte",
    title: "Was tun bei einem Wasserrohrbruch? Erste Schritte richtig machen",
    excerpt:
      "Haupthahn, Strom, Dokumentation: So minimieren Sie Schäden und schaffen Klarheit für Versicherung und Handwerker.",
    date: "2026-01-22",
    category: "Notfall",
    image: images.blogRohr,
    imageAlt: "Sanitärinstallation mit Rohren und Ventilen",
    paragraphs: [
      "Ein Rohrbruch ist ein Notfall: Wasser kann schnell große Schäden verursachen. Bleiben Sie ruhig und ergreifen Sie die wichtigsten Sofortmaßnahmen.",
      "Zuerst schließen Sie die Wasserzufuhr – ideal über den Haupthahn. Kennen Sie dessen Lage nicht, sollten Sie das nachholen, solange es trocken ist. Informieren Sie Mitbewohner oder Nachbarn, wenn Leitungen geteilt sind.",
      "In betroffenen Räumen mit elektrischen Leitungen oder Geräten schalten Sie vorsichtshalber den Strom aus, wenn Wasser in die Nähe von Steckdosen gelangt oder Feuchtigkeit in Verteilungen eindringen könnte.",
      "Lüften Sie, entfernen Sie stehendes Wasser soweit möglich und sichern Sie wertvolle Gegenstände. Fotos und Videos helfen später bei der Schadensmeldung.",
      "Rufen Sie anschließend einen SHK-Fachbetrieb und – bei größeren Schäden – Ihre Versicherung. Dokumentieren Sie Maßnahmen und behalten Sie Protokolle. Unser Notdienst unterstützt Sie bei der Erstsicherung und Planung der Reparatur.",
    ],
  },
  {
    slug: "sanierung-heizungsaustausch",
    title: "Sanierung oder Neubau: Wann lohnt sich der Austausch der Heizungsanlage?",
    excerpt:
      "Wirtschaftlichkeit, Förderung und technischer Zustand: Kriterien für die Entscheidung zwischen Reparatur und Neuinvestition.",
    date: "2025-12-05",
    category: "Heizung",
    image: images.blogSanierung,
    imageAlt: "Moderne Heiztechnik im Heizungskeller",
    paragraphs: [
      "Der Austausch einer Heizungsanlage ist eine strategische Entscheidung. Neben dem technischen Alter spielen Energiepreise, Verfügbarkeit von Ersatzteilen und künftige Standards eine Rolle.",
      "Oft lohnt sich eine Modernisierung, wenn Reparaturen häufen, Verbrauch hoch bleibt und keine effiziente Regelung mehr möglich ist. Eine neue Anlage kann Betriebskosten senken und den Wohnkomfort verbessern.",
      "Bei denkmalgeschützten oder besonderen Gebäuden sind bauliche Randbedingungen zu beachten. Hybridlösungen oder schrittweise Umstellungen können sinnvoll sein.",
      "Förderprogramme können die Investition verbessern – Voraussetzungen ändern sich jedoch. Lassen Sie sich zum Zeitpunkt der Planung beraten und legen Sie technische Nachweise bereit.",
      "Wir erstellen transparente Variantenvergleiche und zeigen, welche Lösung zu Ihrem Gebäude und Budget passt – inklusive Wartung und langfristiger Betriebskosten.",
    ],
  },
  {
    slug: "dsgvo-shk-installationen",
    title: "DSGVO-konforme Installationen: Was SHK-Betriebe beachten müssen",
    excerpt:
      "Verarbeitung von Kundendaten, Kameras an Eingängen und digitale Terminbuchung: ein Überblick für Betriebe und Kundinnen.",
    date: "2025-11-18",
    category: "Recht",
    image: images.blogDsgvo,
    imageAlt: "Unterlagen und Datenschutz am Schreibtisch",
    paragraphs: [
      "SHK-Betriebe verarbeiten personenbezogene Daten – von Angeboten über Wartungsverträge bis zu Fotos von Schadensstellen. Die DSGVO verlangt eine klare Rechtsgrundlage und transparente Information der betroffenen Personen.",
      "Typische Maßnahmen sind Verarbeitungsverzeichnisse, Auftragsverarbeitungsverträge mit Dienstleistern und eine passende Website-Datenschutzerklärung. Bei Newsletter oder Tracking-Tools sind Einwilligungen und Opt-in-Prozesse zu beachten.",
      "Videoüberwachung an Firmengebäuden oder Baustellen erfordert Kennzeichnung, Zweckbindung und Speicherbegrenzung. Die örtliche Aufsichtsbehörde bietet oft Leitfäden an.",
      "Digitale Tools wie mobile Aufmaß-Apps oder Cloud-Telefonie müssen datenschutzkonfiguriert sein. Zugriffsrechte und Schulungen für Mitarbeitende sind Teil eines sinnvollen Gesamtkonzepts.",
      "Dieser Artikel ersetzt keine Rechtsberatung, gibt aber Orientierung. Für konkrete Umsetzung sollten Sie Fachanwälte oder Datenschutzbeauftragte einbinden.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== slug).slice(0, limit);
}
