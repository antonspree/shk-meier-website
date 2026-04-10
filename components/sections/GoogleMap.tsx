import { mapsEmbedUrl } from "@/lib/constants";

export function GoogleMap() {
  return (
    <iframe
      title="Karte: Standort MusterSHK GmbH in Berlin"
      src={mapsEmbedUrl}
      width="100%"
      height={400}
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="rounded-xl shadow-lg"
    />
  );
}
