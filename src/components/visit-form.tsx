"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { IArrow } from "@/components/icons";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";
import { requestVisit } from "@/app/[locale]/prenota/actions";

type State = {
  errors: { name?: string; phone?: string; consent?: string; form?: string };
  values: { name?: string; phone?: string; slot?: string };
};

export function VisitForm() {
  const t = useTranslations("ui.visit");
  const [state, action, pending] = useActionState<State, FormData>(requestVisit, {
    errors: {},
    values: {},
  });
  const slots = t.raw("slots") as string[];
  const errors = Object.values(state.errors).filter(Boolean) as string[];
  const selected = state.values.slot ?? "0";

  return (
    <form className="v-form r-shadow" action={action} noValidate>
      <h2>{t("formTitle")}</h2>
      <p className="v-form__health">{t("health")}</p>

      <label className="v-field" htmlFor="v-name">
        {t("name")}
        <input
          id="v-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t("namePh")}
          defaultValue={state.values.name}
          aria-invalid={state.errors.name ? "true" : undefined}
        />
      </label>

      <label className="v-field" htmlFor="v-tel">
        {t("phone")}
        <input
          id="v-tel"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder={t("phonePh")}
          defaultValue={state.values.phone}
          aria-invalid={state.errors.phone ? "true" : undefined}
        />
      </label>

      <fieldset>
        <legend>{t("when")}</legend>
        <div className="v-slots">
          {slots.map((label, i) => {
            const value = String(i);
            return (
              <label className="v-slot" key={value}>
                <input
                  type="radio"
                  name="slot"
                  value={value}
                  defaultChecked={selected === value}
                />
                <span>{label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Campo trappola per i bot (vedi actions.ts): nascosto alle persone e ai lettori di schermo */}
      <div className="r-sr" aria-hidden="true">
        <label>
          Sito web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="v-privacy">{t("privacyNote")}</p>

      <label className="v-consent" htmlFor="v-consent">
        <input
          id="v-consent"
          name="consent"
          type="checkbox"
          aria-invalid={state.errors.consent ? "true" : undefined}
        />
        <span>
          {t.rich("consent", {
            link: (chunks) => (
              <Link href="/privacy" target="_blank">
                {chunks}
              </Link>
            ),
          })}
        </span>
      </label>

      {errors.length > 0 && (
        <p className="v-error" role="alert">
          {errors.join(" ")}
        </p>
      )}

      <button className="r-btn r-btn--green v-submit" type="submit" disabled={pending}>
        {t("submit")}
        <IArrow />
      </button>

      <p className="v-callnow">
        {t("callNow")} <a href={site.phoneHref}>{t("callNowLink")}</a>
      </p>
    </form>
  );
}
