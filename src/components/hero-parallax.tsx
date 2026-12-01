"use client";

import { useEffect } from "react";
import type { DetailedHTMLProps, HTMLAttributes } from "react";

// <img-auto-parallax> (antfu/img-auto-parallax, MIT): la foto prende profondità e si muove col mouse.
// La mappa di profondità è calcolata una volta in locale (img-auto-parallax-build precompute) e
// sta in public/foto/*.depth.png: i visitatori NON scaricano il modello (19 MB) né ONNX Runtime.
// Serve WebGPU: dove manca, o con "riduci movimento", resta la foto normale (l'<img> figlio).
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "img-auto-parallax": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        "src-depth"?: string;
        trigger?: string;
        idle?: string;
        strength?: string;
        "focus-depth"?: string;
        fetchpriority?: string;
      };
    }
  }
}

type Props = { src: string; depth: string; alt: string; className?: string };

export function HeroParallax({ src, depth, alt, className }: Props) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void import("img-auto-parallax/define");
  }, []);

  return (
    <img-auto-parallax
      className={className}
      src={src}
      alt={alt}
      src-depth={depth}
      trigger="page-hover"
      idle="sway"
      strength="0.04"
      focus-depth="0.35"
    >
      {/* Foto normale finché il componente non parte (o se WebGPU manca): stesso file, una sola richiesta */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} fetchPriority="high" className="h-hero__fallback" />
    </img-auto-parallax>
  );
}
