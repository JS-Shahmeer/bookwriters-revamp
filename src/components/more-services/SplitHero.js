import React from "react";
import { Check } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";

export default function SplitHero({ eyebrow, title, highlight, points, background, service }) {
  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      <div className="relative isolate flex items-center overflow-hidden bg-navy px-[6vw] pb-16 pt-40 lg:pt-44">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px]"
        />
        <div aria-hidden="true" className="absolute -bottom-32 -left-32 -z-10 size-96 rounded-full bg-sage/25 blur-[110px]" />

        <div className="max-w-xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-mustard poppins-semibold">
            <span className="size-1.5 animate-pulse rounded-full bg-sage" />
            {eyebrow}
          </span>
          <h1 className="mt-6 text-4xl leading-tight md:text-5xl xl:text-[56px]">
            {title} <span className="text-sage">{highlight}</span>
          </h1>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/85 poppins-medium">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <QuoteButton />
            <LiveChatButton />
          </div>
        </div>
      </div>

      <div
        className="relative isolate flex items-end bg-cover bg-center px-6 py-12 lg:p-12"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/30 to-navy/70" />
        <div className="w-full rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md md:p-8">
          <h2 className="mb-5 text-2xl text-white md:text-3xl">
            Let’s Talk <span className="text-mustard">About Your Book</span>
          </h2>
          <ContactForm service={service} />
        </div>
      </div>
    </section>
  );
}
