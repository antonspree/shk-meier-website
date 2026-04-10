import { Droplets, Flame, Phone, Wind, type LucideIcon } from "lucide-react";
import type { ServiceSlug } from "@/data/services";

const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  sanitaer: Droplets,
  heizung: Flame,
  klima: Wind,
  notdienst: Phone,
};

export function getServiceIcon(slug: ServiceSlug): LucideIcon {
  return serviceIcons[slug];
}
