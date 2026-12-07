import React from "react";
import { accentLastWords } from "@/lib/text";
import { EbookSection, SectionHeading } from "./Editorial";
import { QuoteCta } from "./EbookButtons";

/** Four double-bordered cards that lift on hover. */
export default function AudienceCards({ eyebrow, title, cards, cta }) {
  return (
    <EbookSection>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <ul className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ icon: Icon, title: cardTitle, text }) => (
          <li
            key={cardTitle}
            className="relative border border-mustard bg-white/85 px-6 pb-[34px] pt-[38px] text-center transition duration-300 ease-out before:pointer-events-none before:absolute before:inset-3 before:border before:border-mustard/40 hover:-translate-y-1.5 hover:border-sage hover:shadow-[0_22px_50px_rgba(0,0,0,0.06)] sm:min-h-[260px] lg:px-[30px]"
          >
            <span className="mx-auto mb-6 flex size-[72px] items-center justify-center bg-white/70">
              <Icon aria-hidden="true" strokeWidth={1.1} className="size-11 text-navy" />
            </span>
            <h3 className="mx-auto mb-3.5 max-w-[220px] text-[22px] font-medium leading-tight text-navy [&_span]:text-sage">
              {accentLastWords(cardTitle)}
            </h3>
            <p className="mx-auto max-w-[250px] text-[15px] leading-[1.75] text-black/65">{text}</p>
          </li>
        ))}
      </ul>
      {cta && (
        <div className="mt-12 text-center">
          <QuoteCta label={cta} />
        </div>
      )}
    </EbookSection>
  );
}
