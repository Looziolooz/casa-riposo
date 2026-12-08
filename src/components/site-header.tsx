"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site, features } from "@/lib/site";
import { IArrow, IBack, IBurger, IClose } from "./icons";

/** Logo dell'insegna (public/logo, ricostruito dalla foto dell'insegna). */
export function SignLogo({ negative = false, alt }: { negative?: boolean; alt: string }) {
  return (
    <Image
      src={negative ? "/logo/logo-insegna-negativo.svg" : "/logo/logo-insegna.svg"}
      alt={alt}
      width={716}
      height={162}
      unoptimized
      priority
    />
  );
}

/** Menu mobile a schermo intero (Mobile-Menu.dc.html). */
function MobileMenu({ onClose }: { onClose: () => void }) {
  const t = useTranslations("ui");
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const items = [
    { href: "/#chi-siamo", label: t("homeNav.about") },
    { href: "/#servizi", label: t("homeNav.services") },
    { href: "/#ammissione", label: t("homeNav.admission") },
    ...(features.team ? [{ href: "/#equipe", label: t("homeNav.team") }] : []),
    { href: "/#lavora", label: t("homeNav.work") },
    { href: "/#visita", label: t("homeNav.contacts") },
  ];

  return (
    <div className="s-menu" role="dialog" aria-modal="true" aria-label={t("open")}>
      <div className="s-menu__head">
        <Link href="/" onClick={onClose} style={{ display: "flex" }}>
          <SignLogo negative alt={`${site.name} — ${t("homeLink")}`} />
        </Link>
        <button ref={close} type="button" className="s-menu__close" aria-label={t("close")} onClick={onClose}>
          <IClose />
        </button>
      </div>
      <nav aria-label={t("open")}>
        <ul>
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} onClick={onClose}>
                {it.label}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="s-menu__foot">
        <Link href="/prenota" onClick={onClose} className="r-btn r-btn--white">
          {t("book")}
          <IArrow />
        </Link>
        <a href={site.phoneHref} className="r-btn r-btn--ghost">
          {t("callUs")} · 0968 754280
        </a>
        <p>{site.address}</p>
      </div>
    </div>
  );
}

/** Testata della home, sopra la foto (Main.dc.html / Mobile-Home.dc.html). */
export function HomeHeader() {
  const t = useTranslations("ui");
  const [open, setOpen] = useState(false);
  return (
    <header className="h-head">
      <Link href="/" className="h-head__logo">
        <SignLogo negative alt={site.name} />
      </Link>
      <nav aria-label={t("open")} className="h-head__nav r-only-d">
        <a href="#servizi">{t("homeNav.services")}</a>
        <a href="#ammissione">{t("homeNav.admission")}</a>
        {features.team && <a href="#equipe">{t("homeNav.team")}</a>}
        <a href="#visita">{t("homeNav.contacts")}</a>
      </nav>
      <Link href="/prenota" className="r-btn r-btn--ghost h-head__cta r-only-d">
        {t("book")}
      </Link>
      <button
        type="button"
        className="h-burger r-only-m"
        aria-label={t("open")}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <IBurger />
      </button>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}

/** Testata della prenotazione (Desktop-Visita.dc.html / Mobile-Visita.dc.html). */
export function FocusHeader({ callButton = true }: { callButton?: boolean }) {
  const t = useTranslations("ui");
  return (
    <header className="s-focus">
      <div className="s-focus__bar">
        <Link href="/" className="s-focus__backm" aria-label={t("back")}>
          <IBack size={20} />
        </Link>
        <Link href="/" className="s-head__logo">
          <SignLogo alt={`${site.name} — ${t("homeLink")}`} />
        </Link>
        <Link href="/" className="s-focus__back">
          <IBack />
          {t("back")}
        </Link>
        {callButton && (
          <a href={site.phoneHref} className="r-btn r-btn--green s-focus__call">
            {t("callUs")} · 0968 754280
          </a>
        )}
      </div>
    </header>
  );
}
