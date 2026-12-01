"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Movimento della home (GSAP + ScrollTrigger). Non cambia l'impaginazione del walkthrough:
 * - apertura: la foto si avvicina piano, titolo e pulsanti salgono; scorrendo la foto va più lenta (parallasse)
 * - servizi (desktop): la sezione si ferma e la riga delle card scorre di lato con lo scroll
 * - come si entra (desktop): le card arrivano una sopra l'altra
 * - perché sceglierci: le righe compaiono una alla volta
 * Tutto spento con "riduci movimento" del sistema. Le comparse generiche sono in reveal.tsx.
 */
export function HomeMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        // Apertura
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".h-hero__img", { scale: 1.12, duration: 2, ease: "power2.out" }, 0)
          .from(".h-hero h1", { y: 48, autoAlpha: 0, duration: 1.1 }, 0.15)
          .from(".h-hero__sub, .h-hero__ctas > *", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.5)
          .from(".h-facts dl", { y: 48, autoAlpha: 0, duration: 0.9 }, 0.75);

        gsap.to(".h-hero__img", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: ".h-hero", start: "top top", end: "bottom top", scrub: true },
        });

        // Perché sceglierci
        gsap.from(".h-why li", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".h-why ul", start: "top 82%", once: true },
        });

        if (!desktop) return;

        // Servizi: sezione ferma, riga che scorre di lato
        const section = document.querySelector<HTMLElement>(".h-serv");
        const scroller = document.querySelector<HTMLElement>(".h-serv__scroller");
        const row = document.querySelector<HTMLElement>(".h-serv__row");
        const knob = document.querySelector<HTMLElement>(".h-serv__knob");
        if (section && scroller && row) {
          section.classList.add("is-pinned");
          scroller.scrollLeft = 0;
          const dist = () => Math.max(0, row.scrollWidth - scroller.clientWidth);
          if (dist() > 0) {
            gsap.to(row, {
              x: () => -dist(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${dist()}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (!knob) return;
                  const w = parseFloat(knob.style.width) || 34;
                  knob.style.left = `${self.progress * (100 - w)}%`;
                },
              },
            });
          }
        }

        // Come si entra (metodo B): titolo e contatore restano fermi (sticky in CSS), i passi scorrono
        // e si accende quello che passa a metà schermo. Gli altri restano visibili, solo più tenui.
        const adm = document.querySelector<HTMLElement>(".h-adm");
        const steps = gsap.utils.toArray<HTMLElement>(".h-step");
        const count = adm?.querySelector<HTMLElement>(".h-adm__count b");
        const bars = adm ? Array.from(adm.querySelectorAll<HTMLElement>(".h-adm__bar i")) : [];
        const setStep = (k: number) => {
          steps.forEach((s, i) => s.classList.toggle("is-on", i === k));
          bars.forEach((b, i) => b.classList.toggle("is-on", i <= k));
          if (count) count.textContent = String(k + 1).padStart(2, "0");
        };
        if (adm && steps.length) {
          adm.classList.add("is-live");
          setStep(0);
          steps.forEach((step, i) =>
            ScrollTrigger.create({
              trigger: step,
              start: "top 60%",
              end: "bottom 60%",
              onToggle: (self) => self.isActive && setStep(i),
            }),
          );
        }

        return () => {
          section?.classList.remove("is-pinned");
          adm?.classList.remove("is-live");
          steps.forEach((s) => s.classList.remove("is-on"));
        };
      },
    );

    return () => mm.revert();
  });

  return null;
}
