// Foto della residenza in public/foto/ (dettagli e licenza in ASSETS.md).
// "real": foto originali fornite dalla struttura.
// "ai": nuove inquadrature ricavate dalle originali con Higgsfield (GPT Image 2.5).
//   TODO [DA CONFERMARE: approvazione della struttura sulle inquadrature "ai"] — prima della messa online.
export const photos = {
  facciata: { src: "/foto/facciata.webp", width: 2000, height: 1116, origin: "real" },
  "sala-pranzo": { src: "/foto/sala-pranzo.webp", width: 2000, height: 1493, origin: "real" },
  cortile: { src: "/foto/cortile.webp", width: 2000, height: 1493, origin: "real" },
  camera: { src: "/foto/camera.webp", width: 2000, height: 1493, origin: "real" },
  "facciata-ingresso": { src: "/foto/facciata-ingresso.webp", width: 2000, height: 1493, origin: "ai" },
  "facciata-ala": { src: "/foto/facciata-ala.webp", width: 2000, height: 1131, origin: "ai" },
  "facciata-verticale": { src: "/foto/facciata-verticale.webp", width: 1600, height: 2000, origin: "ai" },
  "cortile-vista": { src: "/foto/cortile-vista.webp", width: 2000, height: 1131, origin: "ai" },
  "ingresso-ortensie": { src: "/foto/ingresso-ortensie.webp", width: 1600, height: 2000, origin: "ai" },
  "sala-tavola": { src: "/foto/sala-tavola.webp", width: 2000, height: 1493, origin: "ai" },
  "sala-verticale": { src: "/foto/sala-verticale.webp", width: 1600, height: 2000, origin: "ai" },
  "camera-finestra": { src: "/foto/camera-finestra.webp", width: 2000, height: 1493, origin: "ai" },
  "camera-scrivania": { src: "/foto/camera-scrivania.webp", width: 1600, height: 2000, origin: "ai" },
} as const;

export type PhotoId = keyof typeof photos;
