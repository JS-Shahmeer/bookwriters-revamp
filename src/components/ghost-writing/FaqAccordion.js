"use client";
import React, { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqSchema } from "@/lib/seo";
import JsonLd from "@/components/site/JsonLd";
import SectionTitle from "./SectionTitle";

/** Stacked accordion; one answer open at a time, the first open by default. */
export default function FaqAccordion({ title, items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <section className="bg-white pt-24">
      <div className="mx-auto w-[90vw] max-w-7xl">
        <SectionTitle title={title} className="mb-10" />
        <div className="overflow-hidden rounded-md border border-black/10 bg-white">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const Icon = isOpen ? Minus : Plus;
            return (
              <div key={item.question} className="border-b border-black/10 last:border-b-0">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-navy transition-colors poppins-semibold ${
                      isOpen ? "" : "hover:bg-cream/50"
                    }`}
                  >
                    <span data-plain="">{item.question}</span>
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-sage" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-black/75">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
