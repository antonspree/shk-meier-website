"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export type ProjectItem = {
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
};

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="overflow-hidden rounded-2xl border shadow-lg">
        <div className="relative aspect-[16/10]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <CardContent className="p-6">
          <p className="text-sm font-medium text-primary">{project.location}</p>
          <h3 className="mt-1 font-heading text-xl font-semibold text-foreground">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <Link
            href="/kontakt"
            className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
            aria-label={`Anfrage zu Projekt ${project.title}`}
          >
            Ähnliches Projekt anfragen
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
