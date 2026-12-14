"use client";
import React, { useId, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { QuoteButton } from "@/components/site/Buttons";

export default function FaqSplit({ tag, title, highlight, description, image, items, cta = "Ask Our Experts" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <section className="bg-cream/70 py-24">
      <div className="mx-auto grid w-[88vw] max-w-7xl gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <span className="rounded-full bg-navy px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white poppins-semibold">
            {tag}
          </span>
          <h2 className="mt-6 text-4xl leading-tight text-navy md:text-[46px] poppins-bold">
            {title} <span className="text-sage">{highlight}</span>
          </h2>
          <p className="mt-6 text-black/75">{description}</p>
          <QuoteButton label={cta} className="mt-8" />
          <Image src={image} alt="" className="mt-10 hidden w-64 animate-float lg:block" />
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
                      <Plus className="h-5 w-5" />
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
      </div>
    </section>
  );
}
