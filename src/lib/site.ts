// Dati di contatto dalla scheda briefing. PEC e orari: da chiedere al cliente.
export const site = {
  name: "Residenza San Francesco di Paola",
  legalName: "Residenza per anziani San Francesco di Paola di V. Paone & C. S.a.s.",
  vat: "02580580799",
  address: "Contrada Vallini, 88025 Maida (CZ)",
  // Plus Code R9W7+XW Maida (8FCRR9W7+XW), decodificato
  geo: { lat: 38.84744, lng: 16.36481 },
  // Scheda Google "Residenza per Anziani San Francesco di Paola S.A.S. di Vincenzo Paone & C." (cid 0xa851522d89d029c9)
  googleCid: "12128565627024583113",
  // Mappa incorporata della scheda (codice "Incorpora una mappa" fornito il 2026-12-01, lingua portata a it)
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3107.3558920021974!2d16.361455320890443!3d38.84720974656786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133ffd3cec068055%3A0xa851522d89d029c9!2sResidenza%20per%20Anziani%20San%20Francesco%20di%20Paola%20S.A.S.%20di%20Vincenzo%20Paone%20%26%20C.!5e0!3m2!1sit!2sit!4v1796138151357!5m2!1sit!2sit",
  // Link "Scrivi una recensione" della scheda (Google Business Profile, fornito il 2026-12-04)
  googleReview: "https://g.page/r/Cckp0IktUlGoEBM/review",
  phone: "+39 0968 754280",
  phoneHref: "tel:+390968754280",
  email: "casaprotettamaida@gmail.com",
  // Pagina Facebook della struttura (fornita il 2026-12-11)
  facebook: "https://www.facebook.com/p/Residenza-per-anziani-San-Francesco-di-Paola-Maida-100048927738112/",
} as const;

// Sezioni della home che si possono spegnere senza toccare il resto (sezione e voci di menu insieme).
// team: dal 2026-12-08 la sezione mostra solo i ruoli, senza foto. false la nasconde (anche dai menu).
export const features = { team: true } as const;

export const navItems = [
  { href: "/", key: "home" },
  { href: "/servizi", key: "servizi" },
  { href: "/personale", key: "personale" },
  { href: "/qualita", key: "qualita" },
  { href: "/iniziative", key: "iniziative" },
  { href: "/contatti", key: "contatti" },
  { href: "/trasparenza", key: "trasparenza" },
] as const;
