import { defineRouting } from "next-intl/routing";

// Sito solo in italiano (decisione del 2026-11-30): una lingua, URL senza prefisso (/prenota, non /it/prenota).
// I testi restano in messages/it.json, fuori dal codice.
export const routing = defineRouting({
  locales: ["it"],
  defaultLocale: "it",
  localePrefix: "never",
  // Con una lingua sola il cookie NEXT_LOCALE non serve: spento, così il sito non imposta nessun cookie.
  localeCookie: false,
});
