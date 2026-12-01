import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

/** Piè di pagina del walkthrough (Main.dc.html / Mobile-Home.dc.html). Sito a pagina singola. */
export async function SiteFooter() {
  const t = await getTranslations();
  return (
    <footer className="f-foot">
      <div className="r-wrap f-foot__in">
        <Image className="f-foot__logo" src="/logo/logo-insegna-negativo.svg" alt={site.name} width={716} height={162} unoptimized />
        <div className="f-foot__cols">
          <div>
            <b>{t("ui.footer.contacts")}</b>
            {site.address}
            <br />
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div id="lavora">
            <b>{t("ui.footer.work")}</b>
            {t("ui.footer.workText")}
          </div>
          <div>
            <b>{t("ui.footer.residence")}</b>
            V. Paone &amp; C. S.a.s.
            <br />
            {t("footer.vat")} {site.vat}
          </div>
        </div>
        <div className="f-foot__bottom">
          <span>{site.legalName}</span>
          <ul>
            <li>
              <Link href="/privacy">{t("nav.privacy")}</Link>
            </li>
            <li>
              <Link href="/cookie">{t("nav.cookie")}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
