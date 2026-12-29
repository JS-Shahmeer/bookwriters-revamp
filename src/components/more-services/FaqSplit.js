"use client";
import React, { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faqSchema } from "@/lib/seo";
import JsonLd from "@/components/site/JsonLd";
import { QuoteButton } from "@/components/site/Buttons";

export default function FaqSplit({ tag, title, highlight, description, items, cta = "Ask Our Experts" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <section className="bg-cream/70 py-24">
      <div className="mx-auto w-[88vw] max-w-4xl">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-navy px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white poppins-semibold">
            {tag}
          </span>
          <h2 className="mt-6 text-4xl leading-tight text-navy md:text-[46px] poppins-bold">
            {title} <span className="text-sage">{highlight}</span>
          </h2>
          <p className="mt-6 text-black/75">{description}</p>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-white transition-shadow duration-300 ${
                  isOpen ? "border-sage shadow-xl" : "border-black/5 shadow-sm"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center gap-5 p-6 text-left"
                  >
                    <span data-plain="" className="text-3xl text-sage poppins-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span data-plain="" className="flex-1 text-lg text-navy poppins-semibold">
                      {item.question}
                    </span>
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-sage text-white" : "bg-navy/5 text-navy"
                      }`}
                    >
                      <Plus className={`h-5 w-5 ${isOpen ? "text-white" : ""}`} />
                    </span>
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
                    <p className="px-6 pb-6 pl-[4.75rem] text-black/75">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <QuoteButton label={cta} />
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
