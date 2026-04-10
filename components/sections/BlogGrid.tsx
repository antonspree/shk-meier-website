"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { BlogPost } from "@/data/blog-posts";

type BlogGridProps = {
  posts: BlogPost[];
  showExcerpt?: boolean;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogGrid({ posts, showExcerpt = true }: BlogGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <motion.div
          key={post.slug}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="h-full overflow-hidden rounded-2xl border shadow-lg">
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </Link>
            <CardContent className="flex flex-col gap-3 p-6">
              <Badge variant="secondary" className="w-fit rounded-lg">
                {post.category}
              </Badge>
              <Link href={`/blog/${post.slug}`}>
                <h3 className="font-heading text-lg font-semibold leading-snug text-foreground hover:text-primary md:text-xl">
                  {post.title}
                </h3>
              </Link>
              <time
                dateTime={post.date}
                className="text-sm text-muted-foreground"
              >
                {formatDate(post.date)}
              </time>
              {showExcerpt ? (
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              ) : null}
              <Link
                href={`/blog/${post.slug}`}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary"
                aria-label={`Weiterlesen: ${post.title}`}
              >
                Weiterlesen
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
