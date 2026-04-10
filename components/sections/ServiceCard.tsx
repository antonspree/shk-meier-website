"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Flame, Phone, Wind } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ServiceSlug, ServiceSummary } from "@/data/services";

type ServiceCardProps = {
  service: ServiceSummary;
  index: number;
};

function ServiceIcon({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "sanitaer":
      return <Droplets className="size-6" aria-hidden />;
    case "heizung":
      return <Flame className="size-6" aria-hidden />;
    case "klima":
      return <Wind className="size-6" aria-hidden />;
    case "notdienst":
      return <Phone className="size-6" aria-hidden />;
    default:
      return null;
  }
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const isRed = service.accent === "red";
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card
        className={cn(
          "h-full overflow-hidden rounded-2xl border shadow-lg transition-shadow hover:shadow-xl",
          isRed && "border-destructive/30 bg-destructive/[0.06]"
        )}
      >
        <CardContent className="flex flex-col gap-4 p-6 md:p-8">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-xl",
              isRed ? "bg-destructive text-white" : "bg-primary text-primary-foreground"
            )}
          >
            <ServiceIcon slug={service.slug} />
          </div>
          <h3 className="font-heading text-xl font-semibold text-foreground md:text-[28px] md:leading-snug">
            {service.title}
          </h3>
          <p className="flex-1 text-base leading-relaxed text-muted-foreground">
            {service.short}
          </p>
          <Link
            href={`/leistungen/${service.slug}`}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-semibold",
              isRed ? "text-destructive" : "text-primary"
            )}
            aria-label={`Mehr zu ${service.title}`}
          >
            Mehr erfahren
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
