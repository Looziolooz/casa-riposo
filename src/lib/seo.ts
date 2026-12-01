import { site } from "./site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

// Sito a pagina singola: la home, la prenotazione e le pagine legali.
export const routes = ["", "/prenota", "/privacy", "/cookie"] as const;

/** JSON-LD NursingHome con i soli dati confermati dalla scheda. */
export function nursingHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NursingHome",
    name: site.name,
    legalName: site.legalName,
    vatID: `IT${site.vat}`,
    url: siteUrl,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Contrada Vallini",
      postalCode: "88025",
      addressLocality: "Maida",
      addressRegion: "CZ",
      addressCountry: "IT",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://maps.google.com/?cid=${site.googleCid}`,
  };
}
