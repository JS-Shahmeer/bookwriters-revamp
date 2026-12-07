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

/** Carousel of sample books. Optional `cta` adds a quote button (accent-coloured, since the section is navy). */
export default function WorkSection({ cta }) {
  return (
    <section className="overflow-hidden bg-navy pb-28 pt-20">
      <div className="mx-auto w-[92vw]">
        <ScrollSlideHeading
          lines={HEADING_LINES}
          lineClassName="justify-center"
          className="text-center text-6xl leading-none md:text-7xl xl:text-[90px] poppins-bold"
        />

        <div className="mt-20">
          <Carousel slidesToShow={4}>
            {WORK_SAMPLES.map((sample) => (
              <article key={sample.title} className="flex h-full flex-col rounded-[10px] bg-white p-3">
                <div className="overflow-hidden rounded-[10px]">
                  <Image
                    src={sample.img}
                    alt={`${sample.title} sample`}
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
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
          <div className="mt-14 text-center">
            <QuoteButton label={cta} className="!bg-sage" />
          </div>
        )}
      </div>
    </section>
  );
}
