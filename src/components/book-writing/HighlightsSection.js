import React from "react";
import { accentLastWords } from "@/lib/text";
import Carousel from "@/components/site/Carousel";
import { QuoteButton } from "@/components/site/Buttons";

export default function HighlightsSection({ tagline, title, description, features }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy bg-[url(/homepage-assets/section-three/services-bg.png)] bg-cover bg-center py-16">

      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl leading-tight text-white md:text-5xl poppins-bold">{accentLastWords(tagline.trim())}</h2>
          <h3 className="mx-auto mt-6 max-w-4xl text-2xl leading-snug text-white md:text-3xl">{title}</h3>
          <p className="mx-auto mt-4 max-w-3xl text-white/80">{description}</p>
          <QuoteButton className="mt-8" />
        </div>

        <div className="mt-12">
          <Carousel>
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-sage"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-sage text-xl text-white poppins-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-6 text-2xl text-white poppins-bold">{accentLastWords(feature.title)}</h4>
                <p className="mt-3 text-base text-cream/90">{feature.description}</p>
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
