"use client";
import React, { useId, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { accentLastWords } from "@/lib/text";
import { QuoteButton } from "./Buttons";

/** Accordion of questions. Optional `image` sits beside the list on large screens; optional `imageClassName` adjusts it; optional `cta` adds a quote button below. */
export default function FaqSection({ faqs, image, imageAlt = "", imageClassName = "", cta }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <section className="py-14">
      <div className={`mx-auto w-[88vw] ${image ? "max-w-7xl" : "max-w-5xl"}`}>
        <h3 className="text-center text-4xl text-navy md:text-[clamp(2.25rem,5.2vh,50px)] poppins-bold">
          {accentLastWords("Frequently Asked Questions")}
        </h3>

        <div className={image ? "mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : ""}>
          {image && (
            <Image
              src={image}
              alt={imageAlt}
              sizes="(min-width: 1024px) 420px, 80vw"
              className={`mx-auto hidden max-h-[48vh] w-full max-w-[420px] animate-float rounded-2xl object-contain lg:block ${imageClassName}`}
            />
          )}
          <div className={`${image ? "" : "mt-12 "}divide-y divide-black/10 border-y border-black/10`}>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;

              return (
                <div key={faq.question}>
                  <h4>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-[clamp(0.6rem,1.6vh,1.25rem)] text-left text-lg text-navy poppins-semibold"
                    >
                      Q{index + 1}: {faq.question}
                      <Plus
                        className={`h-5 w-5 shrink-0 text-sage transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                  </h4>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-black/75">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {cta && (
          <div className="mt-8 text-center">
            <QuoteButton label={cta} />
          </div>
        )}
      </div>
    </section>
  );
}
