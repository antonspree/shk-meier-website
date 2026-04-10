import { buildMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/data/services";

const d = serviceDetails.notdienst;

export const metadata = buildMetadata({
  title: d.metaTitle.slice(0, 60),
  description: d.metaDescription,
  path: "/leistungen/notdienst",
  keywords: ["SHK Notdienst Berlin", "Rohrbruch", "Heizungsnotdienst"],
});

export default function NotdienstPage() {
  return <ServiceDetailPage detail={d} />;
}
