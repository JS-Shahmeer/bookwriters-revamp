import React from "react";
import { trimText } from "@/lib/text";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";

export default function EditingHero({ tagline, heading, highlight, subheading, description, background }) {
  return (
    <section
      className="relative isolate flex min-h-[80vh] items-center bg-cover bg-bottom pb-24 pt-40"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/90 via-navy/75 to-navy/90" />

      <div className="mx-auto w-[88vw] max-w-5xl text-center text-white">
        <p className="uppercase tracking-[0.3em] text-sage poppins-semibold">{tagline}</p>
        <h1 className="mt-5 text-5xl leading-tight md:text-[64px] xl:text-[75px]">
          {heading} <span className="text-sage">{trimText(highlight)}</span>
          <br />
          {subheading}
        </h1>
        <h2 className="mt-6 text-3xl text-mustard md:text-[45px] poppins-bold">
          <span className="text-white">Every quote,</span> tailored to you
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-white/85">{description}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <QuoteButton label="Get a Free Quote" />
          <LiveChatButton />
        </div>
      </div>
    </section>
  );
}
