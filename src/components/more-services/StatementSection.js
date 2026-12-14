import React from "react";
import Image from "next/image";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import RevealHeading from "./RevealHeading";

/** Intro statement: heading beside a floating book mockup, drop-cap body copy, then quote and chat buttons. */
export default function StatementSection({ badge, heading, subheading, body, image, imageAlt, cta = "Get a Free Quote" }) {
  return (
    <section className="py-24">
      <div className="mx-auto w-[88vw] max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="flex items-center gap-4 text-lg italic text-navy/70">
              <span className="h-px w-12 shrink-0 bg-sage" />
              {badge}
            </p>
            <RevealHeading text={heading} className="mt-8 text-4xl leading-[1.15] text-navy md:text-[46px] poppins-bold" />
            <h3 className="mt-10 border-l-4 border-sage pl-5 text-2xl text-navy">{subheading}</h3>
          </div>
          {image && (
            <Image
              src={image}
              alt={imageAlt}
              sizes="(min-width: 1024px) 420px, 80vw"
              className="mx-auto w-full max-w-sm animate-float lg:max-w-[420px]"
            />
          )}
        </div>
        <p className="mt-10 leading-loose text-black/80 md:columns-2 md:gap-14 [&_a]:text-sage [&_a]:underline first-letter:float-left first-letter:mr-3 first-letter:font-['Playfair',serif] first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-navy">
          {body}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <QuoteButton label={cta} />
          <LiveChatButton variant="dark" />
        </div>
      </div>
    </section>
  );
}
