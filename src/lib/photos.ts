// Foto della residenza in public/foto/ (dettagli e licenza in ASSETS.md).
// "real": foto originali fornite dalla struttura.
// "ai": scene ricavate dalle foto originali con Higgsfield (GPT Image 2.5). Le vecchie inquadrature senza
//   persone sono state tolte il 2026-12-08 (in .design-demos/foto-ai-non-usate/).
//   Dal 2026-12-08 anche scene con ospiti e operatori, sempre di spalle (nessun volto).
//   TODO [DA CONFERMARE: approvazione della struttura sulle inquadrature "ai"] — prima della messa online.
// Ogni immagine non "real" mostrata sul sito porta l'etichetta "generata con IA" (AI Act, art. 50).
export const photos = {
  facciata: { src: "/foto/facciata.webp", width: 2000, height: 1116, origin: "real" },
  "sala-pranzo": { src: "/foto/sala-pranzo.webp", width: 2000, height: 1493, origin: "real" },
  cortile: { src: "/foto/cortile.webp", width: 2000, height: 1493, origin: "real" },
  camera: { src: "/foto/camera.webp", width: 2000, height: 1493, origin: "real" },
  "sala-acquerelli": { src: "/foto/sala-acquerelli.webp", width: 2000, height: 1493, origin: "ai" },
  "camera-coperta": { src: "/foto/camera-coperta.webp", width: 2000, height: 1493, origin: "ai" },
  "palestra-spalliera": { src: "/foto/palestra-spalliera.webp", width: 2000, height: 1493, origin: "ai" },
  "sala-pranzo-pasta": { src: "/foto/sala-pranzo-pasta.webp", width: 2000, height: 1493, origin: "ai" },
  "cortile-tramonto": { src: "/foto/cortile-tramonto.webp", width: 2000, height: 1493, origin: "ai" },
} as const;

export type PhotoId = keyof typeof photos;

/** true per le immagini non fotografiche: sul sito vanno mostrate con l'etichetta "generata con IA". */
export const isAiPhoto = (id: PhotoId) => photos[id].origin !== "real";

// PROVA del 2026-12-08, chiesta dal cliente: bollino "AI*" anche sulle foto vere (facciata, camera in Prenota),
// per vedere l'effetto. Da rimettere a false prima della messa online: sulle foto vere l'avviso sarebbe falso.
export const AI_TAG_ON_ALL = true;

/** true se la foto mostra il bollino "AI*". */
export const showAiTag = (id: PhotoId) => AI_TAG_ON_ALL || isAiPhoto(id);
