import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { IBack, ICheck } from "@/components/icons";
import { SignLogo } from "@/components/site-header";
import { site } from "@/lib/site";

type Props = { searchParams: Promise<{ f?: string }> };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ui.thanks");
  return { title: t("title"), robots: { index: false } };
}

export default async function GraziePage({ searchParams }: Props) {
  const t = await getTranslations("ui.thanks");
  const ui = await getTranslations("ui");
  const visit = await getTranslations("ui.visit");
  const { f } = await searchParams;
  const slots = visit.raw("slots") as string[];
  const slot = f && ["0", "1", "2"].includes(f) ? slots[Number(f)] : null;

  const buttons = (
    <div className="g-btns">
      <Link href="/" className="r-btn r-btn--green">
        <IBack />
        {ui("back")}
      </Link>
      <Link href="/" className="r-btn r-btn--line">
        {ui("more")}
      </Link>
    </div>
  );

  return (
    <div className="g-page" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <header className="r-wrap g-head">
        <Link href="/" className="g-logo">
          <SignLogo alt={`${site.name} — ${ui("homeLink")}`} />
        </Link>
      </header>
      <main id="main" className="g-main">
        <div className="g-card r-shadow">
          <span className="g-check">
            <ICheck />
          </span>
          <h1>{t("title")}</h1>
          <p>{t("text")}</p>
          <div className="g-info">
            <span>
              <b>{t("where")}</b>
              <br />
              <span>{site.address}</span>
            </span>
            <span>
              <b>{t("any")}</b>
              <br />
              <a href={site.phoneHref}>0968 754280</a>
            </span>
            {slot && (
              <span>
                <b>{t("slot")}</b>
                <br />
                <span>{slot}</span>
              </span>
            )}
          </div>
          <div className="r-only-d">{buttons}</div>
        </div>
        <div className="r-only-m" style={{ marginTop: "auto" }}>
          {buttons}
        </div>
      </main>
    </div>
  );
}
