import { buildMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesDetailPreview } from "@/components/sections/ServicesDetailPreview";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { CTASection } from "@/components/sections/CTASection";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { blogPosts } from "@/data/blog-posts";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  ...buildMetadata({
    title: "Sanitär, Heizung & Klima Berlin",
    description:
      "Ihr SHK-Fachbetrieb in Berlin: Sanitär, Heizung, Klima & 24/7-Notdienst. Festpreis, Meisterqualität, schnelle Hilfe bei Notfällen.",
    path: "/",
    keywords: ["SHK Berlin", "Klempner Berlin", "Heizung Notdienst", "Bad Sanierung"],
  }),
  title: {
    absolute: "MusterSHK GmbH | Sanitär, Heizung & Klima Berlin",
  },
};

export default function HomePage() {
  const latest = [...blogPosts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <StatsSection />
      <ServicesDetailPreview />
      <TestimonialsSection />
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-heading text-3xl font-bold text-foreground md:text-[40px]">
                  Aktuelles aus dem Blog
                </h2>
                <p className="mt-2 max-w-xl text-muted-foreground">
                  Tipps zu Heizung, Sanitär, Klima und Notfall – kompakt erklärt.
                </p>
              </div>
              <Link
                href="/blog"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-xl border-primary text-primary hover:bg-primary/10"
                )}
              >
                Zum Blog
              </Link>
            </div>
          </FadeInUp>
          <BlogGrid posts={latest} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
