import { images } from "@/lib/images";

export type ServiceSlug = "sanitaer" | "heizung" | "klima" | "notdienst";

export type ServiceSummary = {
  slug: ServiceSlug;
  title: string;
  short: string;
  image: string;
  accent?: "red";
};

export const serviceSummaries: ServiceSummary[] = [
  {
    slug: "sanitaer",
    title: "Sanitär",
    short:
      "Badmodernisierung, Installationen und Reparatur – sauber geplant und zuverlässig umgesetzt.",
    image: images.sanitaer,
  },
  {
    slug: "heizung",
    title: "Heizung",
    short:
      "Heizungsmodernisierung, Wartung und effiziente Systeme für zuverlässige Wärme.",
    image: images.heizung,
  },
  {
    slug: "klima",
    title: "Klima",
    short:
      "Klimatisierung und Lüftungstechnik für angenehmes Raumklima das ganze Jahr.",
    image: images.klima,
  },
  {
    slug: "notdienst",
    title: "24/7 Notdienst",
    short:
      "Schnelle Hilfe bei Rohrbruch, Heizungsausfall und Notfällen – rund um die Uhr.",
    image: images.notdienst,
    accent: "red",
  },
];

export type ServiceDetail = {
  slug: ServiceSlug;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  intro: string;
  scope: string[];
  faq: { q: string; a: string }[];
  packages: {
    name: string;
    priceHint: string;
    features: string[];
    highlighted?: boolean;
  }[];
  redHero?: boolean;
  extraBlocks?: "emergency";
};

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  sanitaer: {
    slug: "sanitaer",
    navLabel: "Sanitär",
    h1: "Sanitärinstallation vom Fachbetrieb in Berlin",
    metaTitle: "Sanitär Berlin | Installation & Bad | MusterSHK GmbH",
    metaDescription:
      "Sanitärinstallation, Badmodernisierung und Reparatur in Berlin. Festpreis, Meisterbetrieb, schnelle Termine.",
    heroImage: images.sanitaer,
    intro:
      "Von der Planung bis zur Übergabe: Wir realisieren Sanitärinstallationen für Neubau und Sanierung – termintreu, normgerecht und mit klarer Festpreis-Kommunikation.",
    scope: [
      "Komplettbäder und Teilmodernisierungen",
      "Installation von WC, Waschtisch, Dusche und Badewanne",
      "Rohrleitungen, Verteilung und Armaturen",
      "Wartung und Reparatur bei Leitungs- und Armaturenschäden",
    ],
    faq: [
      {
        q: "Wie läuft eine Badmodernisierung ab?",
        a: "Nach Vor-Ort-Termin erhalten Sie ein schriftliches Angebot. Nach Freigabe koordinieren wir Gewerke und liefern einen festen Zeitplan.",
      },
      {
        q: "Arbeiten Sie mit Festpreisen?",
        a: "Ja, für definierte Leistungspakete geben wir Festpreise. Zusatzleistungen werden vorab besprochen und dokumentiert.",
      },
      {
        q: "Wie schnell sind Sie bei einem Rohrbruch vor Ort?",
        a: "Im Notfall erreichen Sie unseren Notdienst unter der 0800-Nummer – typische Einsatzzeiten nennen wir beim Anruf.",
      },
    ],
    packages: [
      {
        name: "Basic",
        priceHint: "ab 2.490 €",
        features: ["Austausch WC & Waschtisch", "Standard-Armaturen", "2 Jahre Gewähr"],
      },
      {
        name: "Standard",
        priceHint: "ab 6.900 €",
        features: [
          "Teilbad mit Dusche",
          "Feinsteinzeug",
          "Elektro-Vorbereitung koordiniert",
        ],
        highlighted: true,
      },
      {
        name: "Premium",
        priceHint: "auf Anfrage",
        features: [
          "Komplettbad inkl. Planung",
          "Premium-Armaturen",
          "Erweiterte Gewähr & Wartung",
        ],
      },
    ],
  },
  heizung: {
    slug: "heizung",
    navLabel: "Heizung",
    h1: "Heizungstechnik & Modernisierung vom Meisterbetrieb",
    metaTitle: "Heizung Berlin | Wartung & Austausch | MusterSHK GmbH",
    metaDescription:
      "Heizungswartung, Austausch und Effizienzberatung in Berlin. Wärmepumpen, Gas, Hydraulischer Abgleich.",
    heroImage: images.heizung,
    intro:
      "Wir planen und installieren effiziente Heizsysteme, führen Wartungen durch und unterstützen Sie bei Förderanträgen – transparent und fachlich fundiert.",
    scope: [
      "Heizungswartung und Störungsbeseitigung",
      "Austausch alter Heizkessel und Systeme",
      "Hydraulischer Abgleich und Regelungstechnik",
      "Beratung zu Wärmepumpe und Hybridlösungen",
    ],
    faq: [
      {
        q: "Wann sollte die Heizung gewartet werden?",
        a: "Hersteller empfehlen jährliche Wartung. Sie erhält Effizienz, Sicherheit und Gewährleistungsansprüche.",
      },
      {
        q: "Welche Förderungen gibt es?",
        a: "Je nach System können BEG/KfW-Förderungen infrage kommen. Wir beraten Sie gerne zur aktuellen Rechtslage.",
      },
      {
        q: "Wie lange dauert ein Heizungstausch?",
        a: "Je nach Gebäude meist wenige Tage bis zwei Wochen. Ein genauer Zeitplan folgt nach Bestandsaufnahme.",
      },
    ],
    packages: [
      {
        name: "Basic",
        priceHint: "ab 189 €",
        features: ["Jährliche Wartung Standard", "Protokoll", "Kleinmaterial"],
      },
      {
        name: "Standard",
        priceHint: "ab 349 €",
        features: [
          "Wartung inkl. Abgasmessung",
          "Hydraulik-Check",
          "Priorisierter Notfallkanal",
        ],
        highlighted: true,
      },
      {
        name: "Premium",
        priceHint: "auf Anfrage",
        features: [
          "Wartung Plus",
          "Fernwartungs-Setup",
          "Jahres-Budgetplan",
        ],
      },
    ],
  },
  klima: {
    slug: "klima",
    navLabel: "Klima",
    h1: "Klimaanlage & Lüftung – Planung und Installation",
    metaTitle: "Klima Berlin | Splitgeräte & Lüftung | MusterSHK GmbH",
    metaDescription:
      "Klimaanlagen für Wohnen und Gewerbe in Berlin: Beratung, Installation, Wartung – effizient und leise.",
    heroImage: images.klima,
    intro:
      "Wir dimensionieren Klima- und Lüftungslösungen passgenau, installieren diskret und übernehmen die regelmäßige Wartung für dauerhaft gute Luft.",
    scope: [
      "Beratung zu Split- und Multi-Split-Systemen",
      "Installation inkl. Leitungsführung und Außenaufstellung",
      "Wartung und Reinigung der Innengeräte",
      "Lüftungstechnik für feuchte Räume (z. B. Bad)",
    ],
    faq: [
      {
        q: "Ist eine Klimaanlage im Altbau möglich?",
        a: "Oft ja – entscheidend sind Leitungswege und Außenaufstellung. Wir prüfen das im Vor-Ort-Termin.",
      },
      {
        q: "Wie laut sind die Geräte?",
        a: "Moderne Geräte arbeiten sehr leise. Wir empfehlen Modelle mit gutem Schallpegel für Schlafzimmer.",
      },
      {
        q: "Braucht eine Klimaanlage Wartung?",
        a: "Ja, Filter und Wärmetauscher sollten regelmäßig geprüft werden – ideal jährlich vor der Saison.",
      },
    ],
    packages: [
      {
        name: "Basic",
        priceHint: "ab 1.890 €",
        features: ["Split 2,5 kW Standard", "Montage Standard", "Basis-Einweisung"],
      },
      {
        name: "Standard",
        priceHint: "ab 2.990 €",
        features: [
          "Leiser Innengeräte-Typ",
          "Kondensatführung optimiert",
          "1 Jahr Wartung inklusive",
        ],
        highlighted: true,
      },
      {
        name: "Premium",
        priceHint: "auf Anfrage",
        features: [
          "Multi-Split",
          "Smart-Steuerung",
          "Erweiterte Garantiepakete",
        ],
      },
    ],
  },
  notdienst: {
    slug: "notdienst",
    navLabel: "Notdienst",
    h1: "24/7 SHK-Notdienst – Schnelle Hilfe bei Notfällen",
    metaTitle: "Notdienst SHK Berlin | 24/7 | MusterSHK GmbH",
    metaDescription:
      "Rohrbruch, Heizungsausfall, Notfall in Berlin: 24/7 erreichbar, schnelle Hilfe durch unseren SHK-Notdienst.",
    heroImage: images.notdienst,
    redHero: true,
    extraBlocks: "emergency",
    intro:
      "Bei Wasserschäden oder Heizungsausfall zählt jede Minute. Unser Notdienst ist rund um die Uhr erreichbar und koordiniert schnelle Einsätze.",
    scope: [
      "Notfall-Haupthahn und erste Maßnahmen",
      "Dichtungen provisorisch sichern",
      "Heizungs-Notabschaltung und Fehlerdiagnose",
      "Koordination mit Versicherung und Gebäudetechnik",
    ],
    faq: [
      {
        q: "Welche Kosten entstehen im Notdienst?",
        a: "Es gelten Notdienst- und Anfahrtstarife. Vor Einsatzbeginn informieren wir Sie transparent.",
      },
      {
        q: "Was ist bei Starkregen zu beachten?",
        a: "Prüfen Sie Keller und Leitungsführungen. Bei Wassereintritt: Strom sichern und Fachbetrieb rufen.",
      },
      {
        q: "Kommen Sie auch nachts?",
        a: "Ja, unser Notdienst ist 24/7 erreichbar – auch an Wochenenden und Feiertagen.",
      },
    ],
    packages: [
      {
        name: "Einsatz",
        priceHint: "Anfahrt + Arbeit",
        features: ["Sofortige Erreichbarkeit", "Erste Hilfe vor Ort", "Dokumentation"],
      },
      {
        name: "Sicherung",
        priceHint: "nach Aufwand",
        features: [
          "Provisorische Abdichtung",
          "Material Standard",
          "Termin für Reparatur",
        ],
        highlighted: true,
      },
      {
        name: "Komplett",
        priceHint: "Angebot",
        features: [
          "Dauerhafte Reparatur",
          "Koordination Gewerke",
          "Festpreis nach Aufmaß",
        ],
      },
    ],
  },
};
