// Solo lato server (la chiave non ha il prefisso NEXT_PUBLIC_, quindi non arriva mai al browser).
// Recensioni Google della residenza, lette lato server dalla Places API (New).
// Il browser dei visitatori non contatta Google: niente cookie di terzi, niente banner.
// Servono due variabili su Vercel: GOOGLE_PLACES_API_KEY (chiave limitata alla sola Places API)
// e GOOGLE_PLACE_ID. Senza, la home usa i dati copiati a mano qui sotto (manualReviews).
// Termini Google: nome dell'autore con link al suo profilo e attribuzione "Google" sempre visibili.

export type GoogleReview = {
  author: string;
  authorUri?: string;
  rating: number;
  text: string;
  when: string;
};

export type GoogleReviews = {
  rating: number;
  count: number;
  mapsUri?: string;
  reviews: GoogleReview[];
};

type PlacesReview = {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

// Dati copiati a mano dalla scheda Google, usati finché non c'è il collegamento automatico (API).
// Solo recensioni vere, copiate senza modifiche, con nome abbreviato. Aggiornare insieme a `asOf`.
// Voto e numero letti dalla scheda incorporata di Google Maps il 2026-12-04.
export const manualReviews: GoogleReviews & { asOf: string } = {
  asOf: "2026-12-04",
  rating: 4.8,
  count: 6,
  reviews: [],
};

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  return (await getFromPlacesApi()) ?? manualReviews;
}

async function getFromPlacesApi(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=it`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      // Una lettura al giorno: resta dentro la quota gratuita mensile di Google.
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const d = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: PlacesReview[];
    };
    if (!d.rating || !d.userRatingCount) return null;

    const reviews = (d.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "",
        authorUri: r.authorAttribution?.uri,
        rating: r.rating ?? 0,
        text: (r.text?.text ?? r.originalText?.text ?? "").trim(),
        when: r.relativePublishTimeDescription ?? "",
      }))
      // Solo recensioni con un testo da leggere; l'ordine resta quello di Google ("più pertinenti").
      .filter((r) => r.author && r.text)
      .slice(0, 3);

    return { rating: d.rating, count: d.userRatingCount, mapsUri: d.googleMapsUri, reviews };
  } catch {
    return null;
  }
}
