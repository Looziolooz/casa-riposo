# ASSETS

## Foto segnaposto (da sostituire con foto reali della struttura)

Generate il 2026-11-17 con Higgsfield, modello Soul 2.0 (`text2image_soul_v2`, 1.5k). Sono immagini AI, non persone o luoghi reali: vanno sostituite prima della messa online. La licenza è quella delle condizioni del piano Higgsfield starter.

| File | Prompt |
|---|---|
| `public/placeholder/nurse.webp` (4:3) | Documentary photo inside a bright Italian nursing home room, a female nurse in light blue scrubs kneels beside an elderly woman in an armchair, holding her hand and smiling, warm natural window light, soft focus background, candid, respectful, realistic |
| `public/placeholder/group.webp` (4:3) | Documentary photo of a group of elderly residents sitting around a table in a bright common room of a southern Italian care home, an educator leads a card game and conversation, smiles, natural daylight, candid, realistic |
| `public/placeholder/hero_fam.webp` (4:3) | Documentary photo in the garden of a care home in Calabria, a nurse in light blue uniform walks slowly beside an elderly woman with a walking stick, olive trees and a terracotta wall in soft afternoon light, warm, calm, realistic |
| `public/placeholder/physio.webp` (4:3) | Documentary photo of a physiotherapist helping an elderly man walk between parallel bars in a clean bright rehabilitation room of an Italian care home, encouraging, natural light, realistic |
| `public/placeholder/hair.webp` (4:3) | Documentary photo of a hairdresser styling the white hair of a smiling elderly woman in a small salon corner of a care home, mirror, warm light, candid, realistic |
| `public/placeholder/visit.webp` (4:3) | Documentary photo on a sunny terrace of a southern Italian care home, an elderly man with his visiting adult daughter sitting together laughing, coffee cups on a small table, hills in the distance, warm light, realistic |
| `public/placeholder/p_dir.webp` (1:1) | Head and shoulders portrait of a male doctor in his fifties, white coat, stethoscope, friendly calm expression, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_inf.webp` (1:1) | Head and shoulders portrait of a female nurse in her thirties in light blue scrubs, warm smile, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_fis.webp` (1:1) | Head and shoulders portrait of a male physiotherapist in his thirties in a white polo shirt, friendly smile, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_psi.webp` (1:1) | Head and shoulders portrait of a female psychologist in her forties, cardigan, kind attentive expression, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_edu.webp` (1:1) | Head and shoulders portrait of a young female social educator in her late twenties, casual sweater, cheerful smile, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_soc.webp` (1:1) | Head and shoulders portrait of a male social worker in his forties, shirt without tie, approachable expression, plain soft light grey background, natural light, realistic |
| `public/placeholder/p_oss.webp` (1:1) | Head and shoulders portrait of a female healthcare assistant in her forties in a white and green uniform, warm smile, plain soft light grey background, natural light, realistic |

## Logo

Ridisegnato a mano in SVG il 2026-11-17 partendo da una foto dell insegna della struttura (monogramma "Pa" bianco in un cerchio verde #1E7046). Il marchio appartiene al cliente. File: `public/logo/mark.svg`, `mark-reverse.svg`, `mark-mono.svg`. Font della scritta nel canvas: Marcellus e Poiret One (Google Fonts, OFL).

## Logo ufficiale ricostruito (2026-11-24)

Ricostruito dalla foto dell'insegna (`.design-demos/img/insegna.png`) per essere identico all'originale:
monogramma «Pa» rimisurato sulla foto e ridisegnato a tracciati; «CASA PROTETTA» e «S. Francesco di Paola»
vettorializzati direttamente dalla foto (non è un font: sono le lettere dell'insegna). Verde del cerchio
campionato dalla foto: `#0D7045`; verde delle scritte: `#234F3F`. Marchio del cliente.

| File | Uso |
|---|---|
| `public/logo/logo-insegna.svg` | Logo completo, su fondi chiari |
| `public/logo/logo-insegna-negativo.svg` | Logo completo, su fondi scuri |
| `public/logo/marchio.svg` / `marchio-negativo.svg` | Solo monogramma (favicon, avatar social) |
| `public/logo/scritta.svg` | Solo le due righe di testo |

I file `mark.svg`, `mark-reverse.svg`, `mark-mono.svg` sono la prima versione semplificata e sono superati da questi.

## Mappa (2026-11-25)

| File | Sorgente | Licenza |
|---|---|---|
| `public/mappa/mappa-maida.webp` (1600×1000) | 35 tile OpenStreetMap standard (`tile.openstreetmap.org`, zoom 15) cucite in un'immagine sola, **centrata sulla struttura**: 38.84744, 16.36481 (Plus Code R9W7+XW Maida, fornito il 2026-12-01; rigenerata lo stesso giorno) | Dati © OpenStreetMap contributors, ODbL: l'attribuzione «© OpenStreetMap contributors» va mostrata sulla mappa (c'è) |

Il segnaposto sta al centro del riquadro, quindi cade sulla struttura. Contrada Vallini non è su OpenStreetMap
né sui geocoder pubblici: per questo i link non cercano l'indirizzo. «Apri in Google Maps» usa la scheda Google
(cid `0xa851522d89d029c9`), «Indicazioni stradali» le coordinate. ⚠️ Il centro del codice di incorporamento
di Google (38.84721, 16.36146) **non** è la struttura: cade su una strada 290 m più a ovest.
Carto basemaps è stato provato e scartato: dal 2026 le tile richiedono una chiave API.

## Video di presentazione del sito (2026-11-25)

Tre video (desktop 1920×1080, iPad 1080×1554, telefono 1080×2340, 30 fps, senza audio) resi con HyperFrames
in `dev-projects/hyperframes-studio/residenza-sito/` (`desktop.html`, `ipad.html`, `telefono.html`,
regia in `walk.js`). Usano le stesse foto dimostrative, il logo ricostruito e la mappa qui sopra.
Font: Familjen Grotesk e Atkinson Hyperlegible (Google Fonts, OFL), copiati in `assets/fonts/`.

## Foto reali della struttura (2026-11-30)

Foto autentiche e originali della residenza, fornite dal cliente (cartella TransferNow del 2026-11-25,
già ritoccate in Photoshop dal fotografo). Convertite in WebP (lato lungo 2000 px, qualità 82) e
**ripulite dai metadati**: gli originali non contenevano coordinate GPS. Hanno la precedenza sui
segnaposto generati qui sopra.

| File | Soggetto | Originale |
|---|---|---|
| `public/foto/facciata.webp` (2000×1116) | Facciata con l'insegna «Casa Protetta S. Francesco di Paola», piazzale | `casariposo1.jpg` 2752×1536 |
| `public/foto/sala-pranzo.webp` (2000×1493) | Sala da pranzo con tavoli apparecchiati | `casariposo2.jpg` 2400×1792 |
| `public/foto/cortile.webp` (2000×1493) | Lato dell'edificio, cortile e vista sulle colline | `casariposo3.jpg` 2400×1792 |
| `public/foto/camera.webp` (2000×1493) | Camera doppia | `casariposo4.jpg` 2400×1792 |

Licenza: uso sul sito della residenza, concesso dalla struttura. ⚠️ **Da confermare per iscritto chi è
l'autore e se l'uso copre anche social e materiale stampato.** Nessuna persona riconoscibile nelle foto.
Le foto del personale e degli ospiti restano da fare, e servirà il loro consenso.

## Nuove inquadrature dalle foto reali (2026-11-30) — rielaborazione AI

Generate con **Higgsfield, GPT Image 2.5** (`gpt_image_2_5`, qualità high, 2K, 2,25 crediti l'una,
12 immagini = 27 crediti), passando come riferimento la foto reale corrispondente. Prompt: «stessa
struttura, stessi colori, materiali, finestre, arredi, insegna; cambia solo il punto di ripresa; non
aggiungere né togliere niente; nessun testo inventato» + l'inquadratura richiesta.
Convertite in WebP (lato lungo 2000 px, q82), senza metadati. Licenza: condizioni del piano
Higgsfield starter; il soggetto sono le foto del cliente.

⚠️ **Sono rielaborazioni, non foto.** Prima della messa online la struttura deve vederle e approvarle
(TODO in `src/lib/photos.ts`). Testi inventati dal modello e **sfocati a mano**: un cartello «Comune di
Paola» e la marca sulla parabola in `facciata-ingresso`, una targa sul muro in `sala-tavola`.

| File | Da | Inquadratura | Dove |
|---|---|---|---|
| `public/foto/facciata-ingresso.webp` | facciata | angolo d'ingresso con insegna e scala | La qualità |
| `public/foto/facciata-ala.webp` | facciata | piazzale, tutta l'ala con i balconi | Il personale |
| `public/foto/facciata-verticale.webp` | facciata | angolo con insegna, verticale | riserva (mobile) |
| `public/foto/cortile-vista.webp` | cortile | verso il cancello e le colline | blocco «Venite a conoscerci», galleria home |
| `public/foto/ingresso-ortensie.webp` | cortile | porta a vetri con le ortensie | Ammissione, galleria home |
| `public/foto/sala-tavola.webp` | sala da pranzo | tavolo apparecchiato da vicino | Servizi, galleria home |
| `public/foto/sala-verticale.webp` | sala da pranzo | verticale | riserva (mobile) |
| `public/foto/camera-finestra.webp` | camera | letto e finestra | galleria home |
| `public/foto/camera-scrivania.webp` | camera | scrivania con TV, verticale | riserva |

**Scartate per il sito** (in `.design-demos/foto-da-verificare/`, fuori da `public/`): `facciata-frontale`,
`sala-lato-opposto`, `camera-verso-porta`. Mostrano parti che le foto originali non inquadrano, quindi
inventate dal modello, e contengono targhe «Casa Protetta» che non risultano. Da usare solo se la
struttura conferma che corrispondono al vero.

## Mappa di profondità dell'apertura (2026-12-01)

| File | Sorgente | Come | Licenza | Uso |
|---|---|---|---|---|
| `public/foto/facciata.depth.png` | `public/foto/facciata.webp` (foto reale) | `npx img-auto-parallax-build precompute` (v0.2.1, modello Depth Anything V2 Small, in locale) su una copia PNG della foto; 518×294, 18 KB | modello Apache-2.0, libreria MIT; la mappa è un derivato della foto della struttura | `<img-auto-parallax src-depth>` nell'apertura (`src/components/hero-parallax.tsx`) |

Se cambia la foto dell'apertura, la mappa va rigenerata: il CLI non legge i `.webp`, quindi serve una
copia `.png` della foto, poi si rinomina l'output in `<foto>.depth.png` accanto all'originale.
