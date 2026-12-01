import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";
import { Pin } from "./icons";

// Mappa statica (tile OpenStreetMap, vedi ASSETS.md) + link a Google Maps.
// Niente iframe di Google: non carica nulla da terzi finché l'utente non clicca, quindi niente
// banner cookie solo per la mappa.
// TODO [DA CONFERMARE: coordinate esatte della struttura] — l'immagine è centrata sul centro di
// Maida e il segnaposto è indicativo. Con le coordinate (o il link Google Maps della scheda)
// rigenerare public/mappa/mappa-maida.webp centrata sulla struttura.
const mapsQuery = encodeURIComponent(`${site.name}, ${site.address}`);
export const mapsLinks = {
  open: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
};

/** Riquadro della mappa del walkthrough (sezione "Dove siamo"): tutto il riquadro apre Google Maps. */
export async function MapFrame({ bubble = false }: { bubble?: boolean }) {
  const t = await getTranslations();
  return (
    <a href={mapsLinks.open} target="_blank" rel="noopener noreferrer" aria-label={t("ui.map.aria")} className="h-map__frame r-shadow">
      {/* eslint-disable-next-line @next/next/no-img-element -- immagine 1600×1000 centrata a misura fissa, come nel walkthrough */}
      <img src="/mappa/mappa-maida.webp" alt={t("map.alt")} width={1600} height={1000} loading="lazy" />
      {bubble && (
        <span className="h-map__bubble r-shadow r-only-d">
          <b>{t("ui.map.place")}</b>
          {t("ui.map.placeSub")}
        </span>
      )}
      <Pin className="h-map__pin" />
      <span className="h-map__attr">© OpenStreetMap contributors</span>
    </a>
  );
}
