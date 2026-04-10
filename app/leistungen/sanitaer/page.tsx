import { buildMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/data/services";

const d = serviceDetails.sanitaer;

export const metadata = buildMetadata({
  title: d.metaTitle.slice(0, 60),
  description: d.metaDescription,
  path: "/leistungen/sanitaer",
  keywords: ["Sanitär Berlin", "Badinstallation", "Klempner"],
});

export default function SanitaerPage() {
  return <ServiceDetailPage detail={d} />;
}
