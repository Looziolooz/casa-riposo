"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Riga dei servizi che scorre di lato, con la barretta che segue lo scorrimento
 * (nel walkthrough la barretta era ferma al 34%; qui è vera).
 */
export function ServicesRow({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ w: 34, x: 0 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => {
      const w = Math.min(100, (el.clientWidth / el.scrollWidth) * 100);
      const max = el.scrollWidth - el.clientWidth;
      const x = max > 0 ? (el.scrollLeft / max) * (100 - w) : 0;
      setBar({ w, x });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div ref={box} className="h-serv__scroller" tabIndex={0} role="region" aria-roledescription="carosello">
        <div className="h-serv__row">{children}</div>
      </div>
      <div className="r-wrap h-serv__track" aria-hidden="true">
        <div>
          <span className="h-serv__knob" style={{ width: `${bar.w}%`, left: `${bar.x}%` }} />
        </div>
      </div>
    </>
  );
}

type Person = { src: string; role: string; what: string };

/** Ritratti dell'équipe a fisarmonica (desktop): si apre quello toccato. */
export function TeamAccordion({ people }: { people: Person[] }) {
  const [active, setActive] = useState(1);
  return (
    <div className="h-team__row">
      {people.map((p, i) => {
        const on = i === active;
        return (
          <button
            key={p.role}
            type="button"
            className="h-team__item"
            aria-pressed={on}
            aria-label={`${p.role}: ${p.what}`}
            onClick={() => setActive(i)}
          >
            <Image src={p.src} alt="" fill sizes="(min-width: 768px) 40vw, 1px" className="h-team__img" />
            <span className="h-team__shade" />
            {on ? (
              <span className="h-team__on">
                <b>{p.role}</b>
                <span>{p.what}</span>
              </span>
            ) : (
              <span className="h-team__off">{p.role}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
