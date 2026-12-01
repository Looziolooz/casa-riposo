"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "@/i18n/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animazioni sobrie allo scroll (GSAP + ScrollTrigger), solo se l'utente non chiede movimento ridotto.
 * - [data-reveal]: l'elemento sale e appare quando entra nella pagina
 * - [data-reveal-stagger]: i figli appaiono uno dopo l'altro
 * - [data-parallax]: l'immagine si ridimensiona piano mentre si scorre
 * Si rilancia a ogni cambio di pagina; useGSAP pulisce da solo tween e trigger.
 */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        root.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.09,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });
        root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.12 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
