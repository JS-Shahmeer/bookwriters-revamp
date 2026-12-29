"use client";
import React, { useEffect, useRef, useState } from "react";
import { accentLastWords } from "@/lib/text";
import { QuoteButton } from "@/components/site/Buttons";

// A step becomes active once its top passes this fraction of the viewport height.
const ACTIVE_LINE = 0.55;

export default function ProcessTimeline({ heading, highlight, intro, steps }) {
  const listRef = useRef(null);
  const progressRef = useRef(null);
  const stepRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frameId = null;

    const update = () => {
      frameId = null;
      const list = listRef.current;
      const line = window.innerHeight * ACTIVE_LINE;
      const rect = list.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      progressRef.current.style.height = `${progress * 100}%`;

      const reached = stepRefs.current.filter((step) => step && step.getBoundingClientRect().top < line).length;
      setActive(Math.max(0, reached - 1));
    };

    const onScroll = () => {
      if (frameId === null) frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="py-24">
      <div className="mx-auto grid w-[88vw] max-w-7xl gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="uppercase tracking-[0.25em] text-sage poppins-semibold">How It Works</p>
          <h2 className="mt-4 text-4xl leading-tight text-black md:text-5xl">
            {heading} <span className="text-sage">{highlight}</span>
          </h2>
          <p className="mt-6 text-black/75">{intro}</p>
          <QuoteButton className="mt-8" />
        </div>

        <ol ref={listRef} className="relative pl-16">
          <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-0.5 bg-navy/10" />
          <span aria-hidden="true" ref={progressRef} className="absolute left-[19px] top-0 w-0.5 bg-sage" />

          {steps.map((step, index) => {
            const reached = index <= active;
            const current = index === active;
            return (
              <li
                key={step.number}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                className="relative pb-10 last:pb-0"
              >
                <span
                  className={`absolute -left-16 top-4 flex size-10 items-center justify-center rounded-full border-2 text-sm transition-colors duration-500 poppins-bold ${
                    reached ? "border-sage bg-sage text-white" : "border-navy/20 bg-white text-navy"
                  }`}
                >
                  {step.number}
                </span>
                <div
                  className={`rounded-2xl border p-7 transition-all duration-500 ${
                    current ? "border-sage bg-white shadow-xl" : "border-transparent bg-white/50"
                  }`}
                >
                  <h3 className="text-2xl text-navy">{accentLastWords(step.title)}</h3>
                  <p className="mt-2 text-black/75">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
