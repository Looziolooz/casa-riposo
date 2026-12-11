import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { nursingHomeJsonLd, siteUrl } from "@/lib/seo";
import "../globals.css";

// Caratteri del walkthrough: Atkinson Hyperlegible per il testo (leggibile per chi vede meno),
// Familjen Grotesk per i titoli (Creative Direction, slide 05).
// File locali (sottoinsieme latin di Google Fonts, OFL) invece di next/font/google: Turbopack 15.5
// va in errore quando Google risponde con URL "l/font?kit=…&skey=…", e romperebbe anche il build.
const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "../../fonts/atkinson-hyperlegible-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/atkinson-hyperlegible-latin-700.woff2", weight: "700", style: "normal" },
  ],
});
const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: "../../fonts/familjen-grotesk-latin-var.woff2",
  weight: "500 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: "Residenza socio-sanitaria per anziani a Maida (CZ).",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Testata e piè di pagina stanno nelle pagine: la home, le pagine interne e la prenotazione
// hanno ciascuna la propria versione (vedi components/site-header.tsx e site-footer.tsx).
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={locale}>
      <body className={`${body.variable} ${display.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(nursingHomeJsonLd()) }}
        />
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
          >
            {t("skip")}
          </a>
          <Reveal className="r-page">{children}</Reveal>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
