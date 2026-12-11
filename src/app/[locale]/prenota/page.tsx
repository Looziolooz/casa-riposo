import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { FocusHeader } from "@/components/site-header";
import { VisitForm } from "@/components/visit-form";
import { photos, showAiTag } from "@/lib/photos";
import { AiTag } from "@/components/ai-tag";
import { IPhone } from "@/components/icons";
import { contactFormEnabled } from "@/lib/contact";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ui.visit");
  return { title: t("title") };
}

export default async function PrenotaPage() {
  const t = await getTranslations("ui.visit");
  const ph = await getTranslations("photos");
  const steps = t.raw("steps") as { t: string; d: string }[];

  return (
    <>
      <FocusHeader />
      <main id="main" className="r-wrap v-main">
        <div className="v-intro" data-reveal>
          <div>
            <h1>{t("title")}</h1>
            <p className="v-intro__lead">{t("lead")}</p>
          </div>
          <div className="v-intro__img">
            <Image
              src={photos.camera.src}
              alt={ph("camera")}
              width={photos.camera.width}
              height={photos.camera.height}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            {showAiTag("camera") && <AiTag />}
          </div>
          <ol className="v-steps">
            {steps.map((s, i) => (
              <li key={s.t} className={i === 0 ? "is-on" : undefined}>
                <b>{s.t}</b>
                <span>{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
        {contactFormEnabled() ? (
          <VisitForm />
        ) : (
          // Form non ancora collegato all'email (lib/contact.ts): niente richieste perse, si prenota al telefono
          <div className="v-form r-shadow">
            <h2>{t("offTitle")}</h2>
            <p>{t("offText")}</p>
            <a href={site.phoneHref} className="r-btn r-btn--green v-submit">
              <IPhone className="r-ico" />
              {site.phone}
            </a>
          </div>
        )}
      </main>
    </>
  );
}
