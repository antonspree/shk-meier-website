import { buildMetadata } from "@/lib/seo";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { ProjectCard, type ProjectItem } from "@/components/sections/ProjectCard";
import { images } from "@/lib/images";

export const metadata = buildMetadata({
  title: "Projekte & Referenzen",
  description:
    "Ausgewählte Referenzen: Badmodernisierung, Heizungstausch und Klima in Berlin – Qualität, die bleibt.",
  path: "/projekte",
  keywords: ["Referenzen SHK", "Bad Referenz Berlin", "Heizungsprojekt"],
});

const projects: ProjectItem[] = [
  {
    title: "Komplettbad in Altbauwohnung",
    location: "Berlin-Prenzlauer Berg",
    description:
      "Barrierefreie Dusche, Fußbodenheizung und effiziente Warmwasserversorgung – termingerecht umgesetzt.",
    image: images.projekt1,
    imageAlt: "Modernisiertes Badezimmer mit ebenerdiger Dusche",
  },
  {
    title: "Heizungsmodernisierung Reihenhaus",
    location: "Berlin-Steglitz",
    description:
      "Austausch alter Gasheizung, hydraulischer Abgleich und smarte Regelung für weniger Verbrauch.",
    image: images.projekt2,
    imageAlt: "Heizungsanlage im Technikraum eines Einfamilienhauses",
  },
  {
    title: "Klimaanlage Wohn- und Essbereich",
    location: "Berlin-Charlottenburg",
    description:
      "Leise Split-Anlage mit optimierter Kondensatführung und diskreter Außenaufstellung.",
    image: images.projekt3,
    imageAlt: "Wohnzimmer mit Klimaanlage an der Decke",
  },
];

export default function ProjektePage() {
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">Projekte &amp; Referenzen</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Einblicke in realisierte Vorhaben – von der Planung bis zur Übergabe.
            </p>
          </FadeInUp>
        </div>
      </section>
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
