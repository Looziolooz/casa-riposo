import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FocusHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Item = { title: string; text: string };
type Section = { heading: string; items: Item[] };

export async function contentMetadata(locale: string, ns: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: ns });
  return { title: t("title"), description: t("intro") };
}

export async function ContentPage({ locale, ns }: { locale: string; ns: string }) {
  setRequestLocale(locale);
  const t = await getTranslations(ns);
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <FocusHeader callButton={false} />
      <main id="main" className="r-wrap" style={{ padding: "72px 20px 96px" }}>
        <h1 className="l-h1">{t("title")}</h1>
        <p className="l-lead">{t("intro")}</p>
        {/* TODO [DA CONFERMARE: testo da redigere con il consulente privacy] — le voci ancora tra parentesi quadre
            in messages/it.json non si pubblicano: compaiono qui solo quando hanno il testo vero. */}
        {sections.map((s) => {
          const items = s.items.filter((it) => !it.text.startsWith("["));
          if (items.length === 0) return null;
          return (
            <section key={s.heading} className="l-sec">
              <h2>{s.heading}</h2>
              {items.map((it) => (
                <div key={it.title} className="l-item">
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              ))}
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
