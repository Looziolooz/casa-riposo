"use server";

import { getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { sendVisitRequest } from "@/lib/contact";

type State = {
  errors: { name?: string; phone?: string; consent?: string; form?: string };
  values: { name?: string; phone?: string; slot?: string };
};

export async function requestVisit(_prev: State, formData: FormData): Promise<State> {
  const t = await getTranslations("ui.visit");
  const name = String(formData.get("name") ?? "")
    .trim()
    .slice(0, 120);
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

  // Campo trappola: invisibile alle persone, lo compilano solo i bot. Fingiamo che sia andata bene e non spediamo nulla.
  const bot = String(formData.get("website") ?? "") !== "";
  if (!bot) {
    const slots = t.raw("slots") as string[];
    const sent = await sendVisitRequest({ name, phone: phoneRaw, slot: slots[Number(slot)] ?? slots[0] });
    if (!sent) return { errors: { form: t("errSend") }, values: { name, phone: phoneRaw, slot } };
  }

  redirect({ href: { pathname: "/prenota/grazie", query: { f: slot } }, locale: "it" });
  return { errors: {}, values: {} };
}
