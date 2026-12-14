import React from "react";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";
import { WORK_SAMPLES } from "./siteContent";
import Carousel from "./Carousel";
import ScrollSlideHeading from "./ScrollSlideHeading";
import { QuoteButton } from "./Buttons";

const HEADING_LINES = [
  [{ text: "Check Out", className: "text-white/50" }],
  [
    { text: "Our", className: "text-white", accent: true },
    { text: "Work", className: "text-sage", accent: true },
  ],
];

/** Carousel of sample books. Optional `cta` adds a quote button; `light` swaps the navy background for cream. */
export default function WorkSection({ cta, headingLines = HEADING_LINES, light = false }) {
  return (
    <section className={`overflow-hidden py-14 ${light ? "bg-cream/60" : "bg-navy"}`}>
      <div className="mx-auto w-[92vw]">
        <ScrollSlideHeading
          lines={headingLines}
          lineClassName="justify-center"
          className="text-center text-[2.6rem] leading-[1.15] md:text-6xl xl:text-[clamp(3.5rem,8vh,84px)] poppins-bold"
        />

        <div className="mt-10">
          <Carousel slidesToShow={4}>
            {WORK_SAMPLES.map((sample) => (
              <article key={sample.title} className="flex h-full flex-col rounded-[10px] bg-white p-3 shadow-md">
                <div className="overflow-hidden rounded-[10px]">
                  <Image
                    src={sample.img}
                    alt={`${sample.title} sample`}
                    className="h-[28vh] min-h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center justify-between gap-4 p-4 text-center">
                  <h4 className="text-xl text-navy">{accentLastWords(sample.title)}</h4>
                  <Link
                    href={sample.href}
                    className="rounded-[10px] bg-sage px-6 py-2.5 text-white transition hover:bg-navy poppins-bold"
                  >
                    View Sample
                  </Link>
                </div>
              </article>
            ))}
          </Carousel>
        </div>

        {cta && (
          <div className="mt-20 text-center">
            <QuoteButton label={cta} />
          </div>
        )}
      </div>
    </section>
  );
}
