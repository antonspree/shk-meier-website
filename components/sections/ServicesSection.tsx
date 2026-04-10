import { FadeInUp } from "@/components/animations/FadeInUp";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { serviceSummaries } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <FadeInUp>
          <h2 className="mb-4 text-center font-heading text-3xl font-bold text-foreground md:text-[40px] md:leading-tight">
            Unsere Leistungen
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Von der Badmodernisierung bis zur Klimaanlage – alles aus einer Hand, mit klarer
            Absprache und Meisterqualität.
          </p>
        </FadeInUp>
        <div className="grid gap-6 md:grid-cols-2">
          {serviceSummaries.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
