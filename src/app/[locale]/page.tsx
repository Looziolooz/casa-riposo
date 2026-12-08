import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HomeHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServicesRow } from "@/components/home-parts";
import { HomeMotion } from "@/components/home-motion";
import { HeroParallax } from "@/components/hero-parallax";
import { MapFrame, mapsLinks } from "@/components/map-block";
import { ReviewsBlock } from "@/components/reviews-block";
import { AiTag } from "@/components/ai-tag";
import { IArrow, IExternal, IPhone, IPlan, ISeal } from "@/components/icons";
import { photos, showAiTag, type PhotoId } from "@/lib/photos";
import { splitSentence } from "@/lib/split";
import { features, site } from "@/lib/site";

type Item = { title: string; text: string };
type Fact = { dt: string; dd: string };
type Role = { role: string; what: string };

// Foto delle card dei servizi, nell'ordine dei servizi (ASSETS.md). Le card senza foto hanno l'icona,
// come nel walkthrough. Le immagini non "real" portano l'etichetta "generata con IA".
const servicePhotos: (PhotoId | null)[] = ["camera-coperta", null, "palestra-spalliera", "sala-acquerelli", "sala-pranzo-pasta", null];

// Testi approvati: COPY.md. I segnaposto [DA CONFERMARE] restano qui come TODO e non vanno pubblicati.
// Struttura e misure: walkthrough approvato (Main.dc.html desktop, Mobile-Home.dc.html mobile).
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const ui = await getTranslations("ui");
  const ph = await getTranslations("photos");
  const cta = await getTranslations("cta");
  const map = await getTranslations("map");
  const services = t.raw("services") as Item[];
  const steps = t.raw("admission.steps") as Item[];
  const points = t.raw("why.points") as Item[];
  const facts = ui.raw("facts") as Fact[];
  const roles = ui.raw("team.people") as Role[];
  const [whyA, whyB] = splitSentence(t("why.statement"));
  const hero = photos.facciata;
  const visitId: PhotoId = "cortile-tramonto";
  const visit = photos[visitId];

  return (
    <>
      {/* Apertura */}
      <section id="top" className="h-hero">
        <HeroParallax src={hero.src} depth="/foto/facciata.depth.png" alt={ph("facciata")} className="h-hero__img" />
        <div className="h-hero__shade" />
        {showAiTag("facciata") && <AiTag className="h-hero__ai" />}
        <HomeHeader />
        <div className="h-hero__body">
          <div className="r-wrap">
            <h1>{t("title")}</h1>
            <div className="h-hero__row">
              <p className="h-hero__sub">{t("subtitle")}</p>
              <div className="h-hero__ctas">
                <Link href="/prenota" className="r-btn r-btn--white">
                  {t("ctaPrimary")}
                  <IArrow />
                </Link>
                <a href={site.phoneHref} className="r-btn r-btn--ghost">
                  <IPhone className="r-ico r-only-d" />
                  {t("ctaSecondary")} · 0968 754280
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main id="main">
        {/* Tre dati */}
        <div className="h-facts">
          <div className="r-wrap">
            <dl className="r-shadow">
              {facts.map((f) => (
                <div key={f.dt}>
                  <dt>{f.dt}</dt>
                  <dd>{f.dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Chi siamo */}
        <section id="chi-siamo" className="r-wrap h-about" data-reveal>
          <h2 className="r-label">{t("about.title")}</h2>
          <p className="h-about__text">{t("about.text")}</p>
          {/* TODO [DA CONFERMARE: anno di fondazione] — testo esteso approvato, da pubblicare quando c'è l'anno:
              "Da {anno} accogliamo persone anziane in Contrada Vallini. Uniamo competenza sanitaria e attenzione
              umana, con un sistema qualità certificato ISO 9001:2015." */}
          <div className="h-about__sign">
            <Image src="/logo/marchio.svg" alt="" width={44} height={44} unoptimized />
            <span>{ui("sign")}</span>
          </div>
        </section>

        {/* Chi accogliamo + Al vostro fianco */}
        <section className="r-wrap h-duo" data-reveal-stagger>
          <article className="h-duo__light">
            <h2>{t("who.title")}</h2>
            <p>{t("who.text")}</p>
            {/* TODO [DA CONFERMARE: livelli di autonomia accolti]. La scheda briefing indica "parzialmente o
                totalmente non autosufficienti o con decadimento senile": da far confermare alla struttura. */}
          </article>
          <article className="h-duo__green">
            <h2>{t("families.title")}</h2>
            <p>{t("families.text")}</p>
            <p className="h-duo__strong">{t("families.text2")}</p>
            {/* TODO [DA CONFERMARE: orari di visita] */}
          </article>
        </section>

        {/* Servizi */}
        <section id="servizi" className="h-serv">
          <div className="r-wrap h-serv__head">
            <h2 className="r-h2">{t("servicesTitle")}</h2>
            <a href="#ammissione" className="h-serv__more r-only-d">
              {t("more")} →
            </a>
            <span className="h-serv__swipe r-only-m">{ui("swipe")}</span>
          </div>
          <ServicesRow>
            {services.map((s, i) => {
              const id = servicePhotos[i];
              return (
                <article key={s.title} className={`h-card${id ? "" : " h-card--green"}`}>
                  {id ? (
                    <div className="h-card__frame">
                      <Image
                        src={photos[id].src}
                        alt={ph(id)}
                        width={photos[id].width}
                        height={photos[id].height}
                        sizes="(max-width: 767px) 400px, 720px"
                        quality={85}
                        className="h-card__media"
                      />
                      {showAiTag(id) && <AiTag />}
                    </div>
                  ) : (
                    <div className="h-card__icon">{i === 1 ? <IPlan /> : <ISeal />}</div>
                  )}
                  <div className="h-card__body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              );
            })}
          </ServicesRow>
          <p className="r-wrap h-ai-note h-ai-note--serv">* {ui("aiNote")}</p>
          {/* TODO [DA CONFERMARE: coinvolgimento della famiglia nel piano di cura] — riguarda "Piano di cura su misura". */}
        </section>

        {/* Come si entra */}
        <section id="ammissione" className="r-wrap h-adm">
          <div className="h-adm__intro" data-reveal>
            <h2 className="r-h2">{t("admission.title")}</h2>
            <p>{t("admission.intro")}</p>
            {/* Contatore del passo attuale: lo accende home-motion.tsx solo su desktop */}
            <div className="h-adm__count" aria-hidden="true">
              <b>01</b>
              <span>/ {String(steps.length).padStart(2, "0")}</span>
            </div>
            <div className="h-adm__bar" aria-hidden="true">
              {steps.map((s) => (
                <i key={s.title} />
              ))}
            </div>
            <div className="h-adm__ctas r-only-d">
              <Link href="/prenota" className="r-btn r-btn--green">
                {t("admission.cta")}
              </Link>
              <Link href="/prenota" className="r-btn r-btn--line">
                {ui("info")}
              </Link>
            </div>
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="h-step">
                <span className="h-step__n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/prenota" className="r-btn r-btn--line r-btn--block-m h-adm__mcta r-only-m">
            {ui("info")}
          </Link>
          {/* TODO [DA CONFERMARE: documenti richiesti dall'ASP, tempi di attesa, rette] */}
        </section>

        {/* L'équipe, solo ruoli: niente foto finché non ci sono quelle vere del personale, con il loro consenso */}
        {features.team && (
          <section id="equipe" className="r-wrap h-team">
            <div className="h-team__head" data-reveal>
              <h2 className="r-h2">{ui("team.title")}</h2>
              <p>{ui("team.intro")}</p>
            </div>
            <ul className="h-team__grid" data-reveal-stagger>
              {roles.map((r, i) => (
                <li key={r.role} className="h-team__role">
                  <span className="h-team__n">{String(i + 1).padStart(2, "0")}</span>
                  <b>{r.role}</b>
                  <span>{r.what}</span>
                </li>
              ))}
              <li className="h-team__role h-team__role--green">
                <b>{ui("team.meet.title")}</b>
                <span>{ui("team.meet.text")}</span>
                <Link href="/prenota" className="h-team__link">
                  {ui("book")}
                  <IArrow />
                </Link>
              </li>
            </ul>
          </section>
        )}

        {/* Perché sceglierci */}
        <section className="h-why">
          <div className="r-wrap" data-reveal>
            <h2 className="r-label">{ui("why")}</h2>
            <p className="h-why__text">
              <span>{whyA}</span> <span>{whyB}</span>
            </p>
            <ul>
              {points.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recensioni Google (lib/reviews.ts): voto e recensioni se configurate, sempre il link per recensire */}
        <ReviewsBlock />

        {/* Dove siamo — mappa centrata sulla struttura (Plus Code R9W7+XW), vedi map-block.tsx */}
        <section id="dove" className="r-wrap h-map">
          <div className="h-map__info" data-reveal>
            <h2 className="r-h2">{map("title")}</h2>
            <p className="h-map__addr">
              Contrada Vallini
              <br />
              88025 Maida (CZ)
            </p>
            <div className="h-map__btns r-only-d">
              <MapButtons open={map("open")} directions={map("directions")} />
            </div>
          </div>
          <MapFrame bubble />
          <div className="h-map__mbtns r-only-m">
            <MapButtons open={map("open")} directions={map("directions")} block />
          </div>
        </section>

        {/* Venite a conoscerci */}
        <section id="visita" className="r-wrap h-visit">
          <div className="h-visit__img">
            <Image src={visit.src} alt={ph(visitId)} width={visit.width} height={visit.height} sizes="(min-width: 768px) 70vw, 100vw" quality={85} />
            {showAiTag(visitId) && <AiTag />}
          </div>
          <div className="h-visit__card r-shadow" data-reveal>
            <h2>{cta("title")}</h2>
            <p>{cta("text")}</p>
            <div className="h-visit__btns">
              <Link href="/prenota" className="r-btn r-btn--green r-btn--block-m">
                {ui("book")}
                <IArrow />
              </Link>
              <a href={site.phoneHref} className="r-btn r-btn--line r-btn--block-m">
                <span className="r-only-d">{ui("callUs")}</span>
                <span className="r-only-m">{ui("callUs")} · 0968 754280</span>
              </a>
            </div>
            <div className="h-visit__contact r-only-d">
              <span>
                <b>{site.phone}</b>
              </span>
              <span>{site.address}</span>
            </div>
          </div>
        </section>
        {/* Nota dell'asterisco "AI*" sulle immagini generate */}
        <p id="nota-ai" className="r-wrap h-ai-note">
          * {ui("aiNote")}
        </p>
      </main>

      <SiteFooter />
      <HomeMotion />
    </>
  );
}

function MapButtons({ open, directions, block = false }: { open: string; directions: string; block?: boolean }) {
  const b = block ? " r-btn--block-m" : "";
  return (
    <>
      <a href={mapsLinks.open} target="_blank" rel="noopener noreferrer" className={`r-btn r-btn--green${b}`}>
        {open}
        <IExternal />
      </a>
      <a href={mapsLinks.directions} target="_blank" rel="noopener noreferrer" className={`r-btn r-btn--line${b}`}>
        {directions}
      </a>
    </>
  );
}
