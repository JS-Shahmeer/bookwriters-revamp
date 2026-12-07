import React from "react";
import { accentLastWords } from "@/lib/text";
import Reveal from "@/components/site/Reveal";
import SectionTitle from "./SectionTitle";
import { SectionQuoteCta } from "./SweepButtons";

/** Three centred feature cards, each with an icon. */
export default function PartnerCards({ title, cards, cta }) {
  return (
    <section className="bg-cream/70 pb-24">
      <div className="mx-auto w-[90vw] max-w-7xl">
        <SectionTitle title={title} className="mb-10" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title: cardTitle, text }, index) => (
            <Reveal
              key={cardTitle}
              delay={index * 120}
              className="h-full bg-white px-8 pb-5 pt-8 text-center shadow-[0_0_22px_-5px_rgba(0,0,0,0.11)] transition-shadow duration-300 hover:shadow-xl"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="mx-auto mb-6 size-[50px] text-sage" />
              <h3 className="mb-4 mt-3 text-[22px] text-navy">{accentLastWords(cardTitle)}</h3>
              <p className="text-black/75">{text}</p>
            </Reveal>
          ))}
        </div>
        <SectionQuoteCta label={cta} />
      </div>
    </section>
  );
}
