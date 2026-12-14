import React from "react";
import { trimText } from "@/lib/text";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import TrustedBy from "@/components/site/TrustedBy";

const HERO_BACKGROUND = "/bookediting-page-assets/hero-section/hero-desk.webp";

/** `accent` is the word of `highlight` shown in the orange script; it defaults to the first word. */
export default function EditingHero({ heading, highlight, accent, description }) {
  const phrase = trimText(highlight);
  const word = accent && phrase.includes(accent) ? accent : phrase.split(" ")[0];
  const at = phrase.indexOf(word);
  const before = phrase.slice(0, at).trim();
  const after = phrase.slice(at + word.length).trim();

  return (
    <>
      <section
        className="relative isolate flex min-h-[80vh] items-start justify-center bg-navy bg-cover bg-bottom pb-24 pt-28 lg:pt-32"
        style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/30 to-transparent" />

        <div className="mx-auto w-[88vw] max-w-5xl text-center text-white">
          <h1 className="text-4xl leading-tight md:text-6xl xl:text-[clamp(2.5rem,5.4vh,58px)]">
            {[heading, before].map((part) => trimText(part)).filter(Boolean).join(" ")}{" "}
            <span>{word}</span> {after}
          </h1>
          <h2 className="mt-3 text-2xl text-white md:text-[clamp(1.5rem,3.2vh,34px)]">
            Every quote, <span>tailored to you.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-white/90">{description}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
            <QuoteButton label="Get a Free Quote" arrow />
            <LiveChatButton icon />
          </div>
        </div>
      </section>
      <div className="bg-navy">
        <TrustedBy />
      </div>
    </>
  );
}
