import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import { ChatSweepButton, QuoteSweepButton } from "./SweepButtons";

/** Copy beside an image, with chat and call buttons. Content is passed as children paragraphs. */
export default function FormulaSplit({ title, image, imageAlt, children }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid w-[90vw] max-w-7xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="order-2 md:order-1">
          <h2 className="text-4xl font-bold leading-tight text-sage md:text-5xl">{accentLastWords(title)}</h2>
          <div className="mt-6 space-y-4 text-black/80 [&_a]:text-sage [&_a]:underline-offset-4 [&_a:hover]:underline">
            {children}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <QuoteSweepButton label="Customize My Book" variant="solidDark" />
            <ChatSweepButton label="Chat Now" variant="outlineDark" />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <Image
            src={image}
            alt={imageAlt}
            sizes="(min-width: 768px) 700px, 90vw"
            className="mx-auto h-auto w-full max-w-2xl"
          />
        </div>
      </div>
    </section>
  );
}
