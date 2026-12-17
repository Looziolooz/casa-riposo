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
            <a className="f-foot__social" href={site.facebook} target="_blank" rel="noopener noreferrer">
              {/* Marchio Facebook (Simple Icons, CC0): lucide non ha più le icone dei marchi */}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
                />
              </svg>
              <span>Facebook</span>
              <span className="r-sr">{t("ui.footer.newTab")}</span>
            </a>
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
          <span className="f-foot__credit">
            {t.rich("ui.footer.credit", {
              link: (chunks) => <a href="https://lorenzodastoli.it/">{chunks}</a>,
            })}
          </span>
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
