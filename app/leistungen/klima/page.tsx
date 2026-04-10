import { buildMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/data/services";

const d = serviceDetails.klima;

export const metadata = buildMetadata({
  title: d.metaTitle.slice(0, 60),
  description: d.metaDescription,
  path: "/leistungen/klima",
  keywords: ["Klimaanlage Berlin", "Split Klima", "Klima Installation"],
});

export default function KlimaPage() {
  return <ServiceDetailPage detail={d} />;
}
