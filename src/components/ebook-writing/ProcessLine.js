import React from "react";
import Reveal from "@/components/site/Reveal";
import { accentLastWords } from "@/lib/text";
import { EbookSection, SectionHeading } from "./Editorial";
import { QuoteCta } from "./EbookButtons";

const pad = (index) => String(index + 1).padStart(2, "0");

/** Numbered steps joined by a dashed gold line on wide screens; each fades up into view. */
export default function ProcessLine({ eyebrow, title, steps, cta }) {
  return (
    <EbookSection className="py-[60px] lg:py-[70px]">
      <SectionHeading eyebrow={eyebrow} title={title} className="mb-12" />
      <ol className="relative grid gap-[34px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:before:absolute lg:before:inset-x-[8%] lg:before:top-[38px] lg:before:border-t lg:before:border-dashed lg:before:border-mustard">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.title} className="relative text-center">
            {/* Opaque fill matches the page background so the dashed line stops at each circle. */}
            <span className="mx-auto mb-[18px] flex size-[76px] items-center justify-center rounded-full border border-mustard bg-[color-mix(in_srgb,var(--color-cream)_40%,white)] text-navy poppins-bold">
              {pad(index)}
            </span>
            <h3 className="mb-2 text-xl font-semibold text-navy [&_span]:text-sage">{accentLastWords(step.title)}</h3>
            <p className="text-sm leading-[1.65] text-black/65">{step.text}</p>
          </Reveal>
        ))}
      </ol>
      {cta && (
        <div className="mt-12 text-center">
          <QuoteCta label={cta} />
        </div>
      )}
    </EbookSection>
  );
}
