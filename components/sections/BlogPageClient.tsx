"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlogGrid } from "@/components/sections/BlogGrid";
import type { BlogPost } from "@/data/blog-posts";

const categories = ["Alle", "Heizung", "Sanitär", "Klima", "Notfall", "Recht"] as const;

type BlogPageClientProps = {
  posts: BlogPost[];
};

export function BlogPageClient({ posts }: BlogPageClientProps) {
  const [tab, setTab] = useState<string>("Alle");

  const filtered = useMemo(() => {
    if (tab === "Alle") return posts;
    return posts.filter((p) => p.category === tab);
  }, [posts, tab]);

  return (
    <Tabs value={tab} onValueChange={setTab} className="w-full">
      <TabsList
        className="mb-10 flex h-auto flex-wrap justify-start gap-2 bg-muted/60 p-2"
        aria-label="Blog-Kategorien filtern"
      >
        {categories.map((c) => (
          <TabsTrigger
            key={c}
            value={c}
            className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {c}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-h-[200px]">
        <BlogGrid posts={filtered} />
      </div>
    </Tabs>
  );
}
