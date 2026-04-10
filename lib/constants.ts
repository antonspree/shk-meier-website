export const company = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME ?? "MusterSHK GmbH",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0800 123 456",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "info@mustershk.de",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "Musterstraße 1, 10115 Berlin",
  street: "Musterstraße 1",
  zipCity: "10115 Berlin",
  openingHours: "Mo–Fr 07:00–18:00, Sa nach Vereinbarung",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mustershk.de";

export const mapsEmbedUrl =
  process.env.NEXT_PUBLIC_MAPS_EMBED_URL ??
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.610041986576!2d13.404954!3d52.520008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84e373f035911%3A0x422435029b0c600!2sBerlin!5e0!3m2!1sde!2sde!4v1";
