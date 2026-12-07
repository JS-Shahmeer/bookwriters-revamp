import React from "react";
import { accentLastWords } from "@/lib/text";
import Reveal from "@/components/site/Reveal";
import SectionTitle from "./SectionTitle";
import { SectionQuoteCta } from "./SweepButtons";

const pad = (index) => String(index + 1).padStart(2, "0");

const DASH = "border-dashed border-black/20";

// Desktop: every row is 200px tall and curves round its number with a 100px semicircle,
// alternating sides. Each row draws only its top edge (the last row also its bottom), so
// consecutive rows share one dashed line and the whole list reads as a single winding path.
const ROW_SIDE = {
  right: { row: "lg:pl-10 lg:pr-[200px]", arc: "right-0 rounded-r-full border-l-0", number: "lg:right-[100px] lg:translate-x-1/2" },
  left: { row: "lg:pl-[200px] lg:pr-10", arc: "left-0 rounded-l-full border-r-0", number: "lg:left-[100px] lg:-translate-x-1/2" },
};

/** Steps laid along a dashed path that winds round large numbered circles. */
export default function ProcessZigzag({ title, text, steps, cta }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-[90vw] max-w-6xl">
        <SectionTitle title={title} text={text} className="mb-14" />

        <ol>
          {steps.map((step, index) => {
            const side = ROW_SIDE[index % 2 === 0 ? "right" : "left"];
            const isLast = index === steps.length - 1;
            return (
              <Reveal
                as="li"
                key={step.title}
                from={index % 2 === 0 ? "right" : "left"}
                className={`relative flex flex-col gap-4 border-l-4 pb-10 pl-6 ${DASH} lg:-mt-1 lg:h-[200px] lg:justify-center lg:border-l-0 lg:pb-0 lg:first:mt-0 ${side.row}`}
              >
                <span aria-hidden="true" className={`absolute inset-x-[100px] top-0 hidden border-t-4 lg:block ${DASH}`} />
                {isLast && (
                  <span aria-hidden="true" className={`absolute inset-x-[100px] bottom-0 hidden border-b-4 lg:block ${DASH}`} />
                )}
                <span aria-hidden="true" className={`absolute top-0 hidden h-full w-[100px] border-4 lg:block ${DASH} ${side.arc}`} />

                <span
                  aria-hidden="true"
                  className={`flex size-16 shrink-0 items-center justify-center rounded-full bg-sage text-3xl text-white shadow-lg poppins-medium lg:absolute lg:top-1/2 lg:size-36 lg:-translate-y-1/2 lg:text-7xl ${side.number}`}
                >
                  {pad(index)}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-sage md:text-[34px]">{accentLastWords(step.title)}</h3>
                  <p className="mt-2 text-black/80">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
        <SectionQuoteCta label={cta} className="mt-14" />
      </div>
    </section>
  );
}
