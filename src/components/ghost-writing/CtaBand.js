import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import Reveal from "@/components/site/Reveal";
import { ChatSweepButton, PhoneSweepButton, QuoteSweepButton } from "./SweepButtons";
import Background from "../../../public/ghostwriting-page-assets/hero-section/hero-section-bg.webp";

/** Full-width image band with a centred call to action. */
export default function CtaBand({ lead, title, description }) {
  return (
    <section className="relative isolate overflow-hidden py-24">
      <Image src={Background} alt="" fill sizes="100vw" className="-z-20 object-cover grayscale" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/85" />

      <Reveal className="mx-auto w-[90vw] max-w-4xl text-center">
        <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
          {lead}{" "}
          <span data-plain="" className="text-sage">
            {accentLastWords(title)}
          </span>
        </h2>
        <p className="mt-8 text-white/90">{description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <QuoteSweepButton label="Get a Free Quote" variant="solid" />
          <ChatSweepButton label="Chat With Our Expert Now!" variant="outline" className="border-white" />
          <PhoneSweepButton variant="outline" className="border-white" />
        </div>
      </Reveal>
    </section>
  );
}
