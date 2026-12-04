import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";
import { GoogleMap } from "./google-map";

// Sezione "Dove siamo": mappa di Google Maps della scheda della residenza, caricata solo su richiesta
// del visitatore (google-map.tsx). Prima del clic si vede l'anteprima statica public/mappa/mappa-maida.webp,
// centrata sul Plus Code R9W7+XW Maida (fornito il 2026-12-01), quindi il segnaposto cade sulla struttura.
// "Apri" porta alla scheda Google della residenza (cid dal codice di incorporamento fornito il 2026-12-01);
// le indicazioni usano le coordinate, perché "Contrada Vallini" non è riconosciuta dai geocoder.
const mapsPoint = `${site.geo.lat},${site.geo.lng}`;
export const mapsLinks = {
  open: `https://maps.google.com/?cid=${site.googleCid}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsPoint}`,
};

/** Riquadro della mappa del walkthrough (sezione "Dove siamo"). */
export async function MapFrame({ bubble = false }: { bubble?: boolean }) {
  const t = await getTranslations();
  return (
    <GoogleMap
      src={site.googleMapsEmbed}
      bubble={bubble}
      labels={{
        load: t("map.load"),
        note: t("map.note"),
        cookie: t("map.cookie"),
        title: t("map.iframeTitle"),
        alt: t("map.alt"),
        place: t("ui.map.place"),
        placeSub: t("ui.map.placeSub"),
      }}
    />
  );
}
