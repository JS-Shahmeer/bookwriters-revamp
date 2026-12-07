import React from "react";
import { accentLastWords } from "@/lib/text";
import { EbookSection, SectionHeading } from "./Editorial";
import { QuoteCta } from "./EbookButtons";

/** Three ruled columns, each a line icon over a title and short description. */
export default function IncludedGrid({ eyebrow, title, text, items, cta }) {
  return (
    <EbookSection className="py-[60px] lg:py-[70px]">
      <SectionHeading eyebrow={eyebrow} title={title} text={text} className="mb-12" />
      <ul className="grid border-y border-black/10 md:grid-cols-3">
        {items.map(({ icon: Icon, title: itemTitle, text: itemText }) => (
          <li
            key={itemTitle}
            className="border-b border-black/10 px-[26px] py-11 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <Icon aria-hidden="true" strokeWidth={1} className="mx-auto mb-[22px] size-[84px] text-navy" />
            <h3 className="mb-3 text-[21px] font-medium leading-tight text-navy [&_span]:text-sage">
              {accentLastWords(itemTitle)}
            </h3>
            <p className="text-sm leading-[1.7] text-black/65">{itemText}</p>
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
