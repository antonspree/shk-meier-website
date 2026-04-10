import { buildMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/data/services";

const d = serviceDetails.heizung;

export const metadata = buildMetadata({
  title: d.metaTitle.slice(0, 60),
  description: d.metaDescription,
  path: "/leistungen/heizung",
  keywords: ["Heizung Berlin", "Heizungswartung", "Heizungstausch"],
});

export default function HeizungPage() {
  return <ServiceDetailPage detail={d} />;
}
