"use server";

import { getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

type State = {
  errors: { name?: string; phone?: string; consent?: string };
  values: { name?: string; phone?: string; slot?: string };
};

export async function requestVisit(_prev: State, formData: FormData): Promise<State> {
  const t = await getTranslations("ui.visit");
  const name = String(formData.get("name") ?? "").trim();
  const phoneRaw = String(formData.get("phone") ?? "").trim();
  const phone = phoneRaw.replace(/[\s+\-.]/g, "");
  const consent = formData.get("consent");
  const slotRaw = String(formData.get("slot") ?? "0");
  const slot = ["0", "1", "2"].includes(slotRaw) ? slotRaw : "0";

  const errors: State["errors"] = {};
  if (name.length < 2) errors.name = t("errName");
  if (!/^\d{6,15}$/.test(phone)) errors.phone = t("errPhone");
  if (consent !== "on") errors.consent = t("errConsent");

  if (Object.keys(errors).length > 0) {
    return { errors, values: { name, phone: phoneRaw, slot } };
  }

  // TODO [DA CONFERMARE: dove arrivano le richieste] — fase 4: salvare in contact_requests (src/db/schema.ts, type "visita")
  // e avvisare la struttura via email (Resend). Oggi la richiesta NON viene salvata né inviata.
  redirect({ href: { pathname: "/prenota/grazie", query: { f: slot } }, locale: "it" });
  return { errors: {}, values: {} };
}
