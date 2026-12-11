// Richieste di essere richiamati dal form di /prenota: arrivano per email alla struttura tramite Resend (resend.com).
// Servono tre variabili su Vercel:
//   RESEND_API_KEY      chiave API di Resend (permesso "Sending access")
//   CONTACT_EMAIL_FROM  mittente su un dominio verificato in Resend, es. "Sito Casa Protetta <sito@casaprotettamaida.it>"
//   CONTACT_EMAIL_TO    dove arrivano le richieste, es. l'email della struttura
// Se ne manca una il form non compare: /prenota invita a telefonare, così nessuna richiesta va persa.

export function contactFormEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_FROM && process.env.CONTACT_EMAIL_TO);
}

type VisitRequest = { name: string; phone: string; slot: string };

/** Spedisce la richiesta alla struttura. true se Resend l'ha accettata. */
export async function sendVisitRequest({ name, phone, slot }: VisitRequest): Promise<boolean> {
  if (!contactFormEnabled()) return false;
  const text = [
    "Nuova richiesta di essere richiamati dal sito (primo contatto, per informazioni).",
    "",
    `Nome: ${name}`,
    `Telefono: ${phone}`,
    `Quando richiamare: ${slot}`,
    "",
    "La persona ha accettato l'informativa privacy e chiede di essere ricontattata.",
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_EMAIL_FROM,
        to: [process.env.CONTACT_EMAIL_TO],
        subject: `Richiesta di chiamata: ${name}`,
        text,
      }),
      cache: "no-store",
    });
    if (!res.ok) console.error("Resend:", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("Resend:", err);
    return false;
  }
}
