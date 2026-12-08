import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/** Avviso IA (AI Act, art. 50): bollino verde "AI*", spiegato dalla nota in fondo alla home (#nota-ai). */
export async function AiTag({ className = "" }: { className?: string }) {
  const ui = await getTranslations("ui");
  return (
    <Link href="/#nota-ai" className={`r-ai-tag ${className}`.trim()} title={ui("aiTagFull")}>
      <span aria-hidden="true">{ui("aiTag")}</span>
      <span className="r-sr">{ui("aiTagFull")}</span>
    </Link>
  );
}
