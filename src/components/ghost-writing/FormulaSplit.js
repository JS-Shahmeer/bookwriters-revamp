import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import Reveal from "@/components/site/Reveal";
import { ChatSweepButton, PhoneSweepButton, QuoteSweepButton } from "./SweepButtons";

/** Copy beside an image, with chat and call buttons. Content is passed as children paragraphs. */
export default function FormulaSplit({ title, image, imageAlt, children }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid w-[90vw] max-w-7xl items-center gap-12 md:grid-cols-2">
        <Reveal from="left" className="order-2 md:order-1">
          <h2 className="text-4xl font-bold leading-tight text-sage md:text-5xl">{accentLastWords(title)}</h2>
          <div className="mt-6 space-y-4 text-black/80 [&_a]:text-sage [&_a]:underline-offset-4 [&_a:hover]:underline">
            {children}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <QuoteSweepButton label="Customize My Book" variant="solidDark" />
            <ChatSweepButton label="Chat Now" variant="outlineDark" />
            <PhoneSweepButton variant="outlineDark" />
          </div>
        </Reveal>
        <Reveal from="right" className="order-1 md:order-2">
          <Image
            src={image}
            alt={imageAlt}
            sizes="(min-width: 768px) 450px, 90vw"
            className="mx-auto w-full max-w-[450px] md:ml-auto md:mr-0"
          />
        </Reveal>
      </div>
    </section>
  );
}
