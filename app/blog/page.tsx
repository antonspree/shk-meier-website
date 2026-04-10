import { buildMetadata } from "@/lib/seo";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { BlogPageClient } from "@/components/sections/BlogPageClient";
import { blogPosts } from "@/data/blog-posts";

export const metadata = buildMetadata({
  title: "Blog – SHK-Wissen & Tipps",
  description:
    "Ratgeber zu Heizung, Sanitär, Klima und Notfall: praxisnahe Tipps vom SHK-Meisterbetrieb in Berlin.",
  path: "/blog",
  keywords: ["Heizung Tipps", "Sanitär Blog", "Klima Ratgeber"],
});

export default function BlogPage() {
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeInUp>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">
              SHK-Wissen &amp; Tipps
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Aktuelle Themen rund um Installation, Wartung und Sicherheit – verständlich erklärt.
            </p>
          </FadeInUp>
        </div>
      </section>
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <BlogPageClient posts={sorted} />
        </div>
      </section>
    </>
  );
}
