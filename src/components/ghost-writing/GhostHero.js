"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import Reveal from "@/components/site/Reveal";
import { PhoneSweepButton, QuoteSweepButton } from "./SweepButtons";
import Background from "../../../public/ghostwriting-page-assets/section-three/section-three-bg.webp";

// How far (px) the decorative layers drift as the pointer crosses the banner.
const DRIFT = 30;

export default function GhostHero({ lead, title, description, ctaLabel }) {
  const sectionRef = useRef(null);

  // Pointer parallax: the pattern layers drift opposite to the cursor.
  useEffect(() => {
    const section = sectionRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId = null;
    let pointer = { x: 0, y: 0 };

    const apply = () => {
      frameId = null;
      section.style.setProperty("--drift-x", `${pointer.x * -DRIFT}px`);
      section.style.setProperty("--drift-y", `${pointer.y * -DRIFT}px`);
    };

    const onMove = (event) => {
      const rect = section.getBoundingClientRect();
      pointer = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      if (frameId === null) frameId = requestAnimationFrame(apply);
    };

    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[40.5rem] items-center overflow-hidden bg-navy pb-20 pt-40"
    >
      <Image src={Background} alt="" fill priority sizes="100vw" className="-z-30 object-cover grayscale" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-navy/85" />

      {/* Parallax layers */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1.5px)] bg-[size:26px_26px] opacity-60 transition-transform duration-300 ease-out [transform:translate(var(--drift-x,0),var(--drift-y,0))]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-sage/30 blur-[120px] transition-transform duration-500 ease-out [transform:translate(calc(var(--drift-x,0px)*-2),calc(var(--drift-y,0px)*-2))]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-24 -z-10 size-[26rem] rounded-full border border-white/10 transition-transform duration-500 ease-out [transform:translate(calc(var(--drift-x,0px)*1.5),calc(var(--drift-y,0px)*1.5))]"
      />

      <Reveal className="mx-auto w-[90vw] max-w-4xl text-center">
        <h1 className="text-3xl leading-tight text-white md:text-5xl">
          {lead}
          <br />
          <span data-plain="" className="font-bold text-sage">
            {accentLastWords(title)}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-white/90">{description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <QuoteSweepButton label={ctaLabel} />
          <PhoneSweepButton />
        </div>
      </Reveal>
    </section>
  );
}
