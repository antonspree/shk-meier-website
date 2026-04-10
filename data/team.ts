import { images } from "@/lib/images";

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Michael Krämer",
    role: "Geschäftsführung & Meister SHK",
    image: images.team1,
    bio: "Über 20 Jahre Erfahrung in der Gebäudetechnik, Fokus auf effiziente Anlagen und transparente Kundenkommunikation.",
  },
  {
    name: "Stefan Weber",
    role: "Projektleitung Heizung & Klima",
    image: images.team2,
    bio: "Plant Modernisierungen und koordiniert Gewerke – von der Bestandsaufnahme bis zur Inbetriebnahme.",
  },
  {
    name: "Anna Schneider",
    role: "Kundenservice & Terminplanung",
    image: images.team3,
    bio: "Ihre Ansprechpartnerin für Termine, Angebote und Nachfragen – schnell und zuverlässig.",
  },
];

export type TimelineEntry = { year: string; title: string; text: string };

export const companyTimeline: TimelineEntry[] = [
  {
    year: "2003",
    title: "Gründung",
    text: "Start als Zweimannbetrieb mit Fokus auf Sanitärinstallationen in Berlin.",
  },
  {
    year: "2010",
    title: "Wachstum Heizung",
    text: "Ausbau der Heizungstechnik inklusive Wartungsverträge für Privat und Gewerbe.",
  },
  {
    year: "2016",
    title: "Klima & Lüftung",
    text: "Erweiterung um Klima- und Lüftungslösungen für Wohn- und Geschäftsbauten.",
  },
  {
    year: "2024",
    title: "Digital & Notdienst",
    text: "24/7-Notdienst und digitale Prozesse für schnellere Reaktionszeiten.",
  },
];
