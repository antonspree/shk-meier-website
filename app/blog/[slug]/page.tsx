import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { getPostBySlug, getRelatedPosts, blogPosts } from "@/data/blog-posts";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title.slice(0, 60),
    description: post.excerpt.slice(0, 155),
    path: `/blog/${post.slug}`,
    keywords: [post.category, "SHK Blog Berlin"],
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      <article>
        <div className="bg-background">
          <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Zurück zum Blog
            </Link>
          </div>
          <div className="relative mx-auto aspect-[21/9] max-w-6xl md:rounded-2xl">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover md:rounded-2xl"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
          <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>
            <h1 className="font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl md:leading-tight">
              {post.title}
            </h1>
            <time
              dateTime={post.date}
              className="mt-4 block text-sm text-muted-foreground"
            >
              {new Date(post.date).toLocaleDateString("de-DE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <div className="prose prose-slate mt-10 max-w-none">
              {post.paragraphs.map((p, i) => (
                <p key={i} className="mb-6 text-base leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-12 rounded-2xl bg-primary/10 p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Projekt besprechen?
              </h2>
              <p className="mt-2 text-muted-foreground">
                Wir beraten Sie vor Ort oder telefonisch – unverbindlich und transparent.
              </p>
              <Link
                href="/kontakt"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "mt-4 inline-flex rounded-xl shadow-lg"
                )}
              >
                Jetzt Termin vereinbaren
              </Link>
            </div>
          </div>
        </div>
      </article>
      <section className="border-t border-border bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="mb-8 font-heading text-2xl font-semibold text-foreground">
            Verwandte Artikel
          </h2>
          <BlogGrid posts={related} />
        </div>
      </section>
    </>
  );
}
