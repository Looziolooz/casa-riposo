"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Pin } from "./icons";

// Mappa di Google Maps a due clic: finché il visitatore non la chiede si vede l'anteprima statica
// (tile OpenStreetMap, nessuna richiesta a Google), poi si carica l'iframe della scheda della residenza.
// Così Google non imposta cookie prima del consenso e non serve un banner solo per la mappa.
// La scelta resta in localStorage: alle visite successive la mappa si carica subito.
const KEY = "cr-consent-google-maps";

type Labels = { load: string; note: string; cookie: string; title: string; alt: string; place: string; placeSub: string };

export function GoogleMap({ src, labels, bubble = false }: { src: string; labels: Labels; bubble?: boolean }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") setOn(true);
    } catch {}
  }, []);

  const load = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setOn(true);
  };

  return (
    <div className="h-map__frame r-shadow">
      {on ? (
        <iframe src={src} title={labels.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- immagine 1600×1000 centrata a misura fissa, come nel walkthrough */}
          <img src="/mappa/mappa-maida.webp" alt={labels.alt} width={1600} height={1000} loading="lazy" />
          {bubble && (
            <span className="h-map__bubble r-shadow r-only-d">
              <b>{labels.place}</b>
              {labels.placeSub}
            </span>
          )}
          <Pin className="h-map__pin" />
          <span className="h-map__attr">© OpenStreetMap contributors</span>
          <div className="h-map__consent">
            <button type="button" onClick={load} className="r-btn r-btn--white r-shadow">
              {labels.load}
            </button>
            <p>
              {labels.note} <Link href="/cookie">{labels.cookie}</Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
