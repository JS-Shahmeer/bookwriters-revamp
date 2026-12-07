"use client";
import React, { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { EbookSection, Eyebrow } from "./Editorial";

/** Narrow stack of separate question cards; one open at a time, the first open by default. */
export default function FaqStack({ title, items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <EbookSection className="py-[60px] lg:py-[70px]">
      <div className="mx-auto max-w-[860px]">
        <Eyebrow as="h2" className="mb-7 text-center">
          {title}
        </Eyebrow>
        <div className="space-y-3.5">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const Icon = isOpen ? Minus : Plus;
            return (
              <div key={item.question} className="border border-black/10 bg-white/80">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-[18px] px-5 py-[18px] text-left transition-colors poppins-medium sm:min-h-[68px] sm:px-6 sm:py-5 sm:text-lg ${
                      isOpen ? "text-sage" : "text-navy hover:text-sage"
                    }`}
                  >
                    <span data-plain="">{item.question}</span>
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-sage" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                  <p className="px-5 pb-5 text-[15px] leading-[1.7] text-black/65 sm:px-6 sm:pb-[22px]">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </EbookSection>
  );
}
