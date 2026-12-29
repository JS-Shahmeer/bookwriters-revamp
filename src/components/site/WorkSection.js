import React from "react";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";
import { SERVICE_SAMPLES } from "./siteContent";
import Carousel from "./Carousel";
import InlineHeading from "./InlineHeading";
import { QuoteButton } from "./Buttons";

const HEADING_LINES = [
  [{ text: "Check Out", className: "text-white" }],
  [
    { text: "Our", className: "text-white", accent: true },
    { text: "Work", className: "text-sage", accent: true },
  ],
];

/** Carousel with one card per service: its main page illustration, the service name and a link to the page. Optional `cta` adds a quote button; `light` swaps the navy background for cream. */
export default function WorkSection({ cta, headingLines = HEADING_LINES, light = false }) {
  return (
    <section className={`overflow-hidden py-14 ${light ? "bg-cream/60" : "bg-navy"}`}>
      <div className="mx-auto w-[92vw]">
        <InlineHeading
          lines={headingLines} className="justify-center text-center text-4xl leading-tight md:text-5xl xl:text-[clamp(3rem,4.4vw,72px)] poppins-bold" />

        <div className="mt-10">
          <Carousel slidesToShow={4} pageDots>
            {SERVICE_SAMPLES.map((sample) => (
              <article key={sample.title} className="flex h-full flex-col rounded-[10px] bg-white p-3 shadow-md">
                <Link href={sample.href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-[10px] bg-cream/60">
                  <Image
                    src={sample.img}
                    alt=""
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
                    className="h-[28vh] min-h-44 w-full object-contain p-2 transition-transform duration-500 hover:scale-105"
                  />
                </Link>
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
