import React from "react";
import { accentLastWords } from "@/lib/text";
import Carousel from "@/components/site/Carousel";
import { QuoteButton } from "@/components/site/Buttons";

export default function HighlightsSection({ tagline, title, description, features }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy bg-[url(/homepage-assets/section-three/services-bg.png)] bg-cover bg-center py-16">

      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <div className="md:w-3/5">
            <h2 className="text-3xl leading-snug text-white md:text-4xl">{title}</h2>
            <p className="mt-6 text-white/80">{description}</p>
            <QuoteButton className="mt-8" />
          </div>
          <h4 className="animate-float text-4xl text-mustard md:w-2/5 md:text-right md:text-5xl">
            {accentLastWords(tagline.trim())}
          </h4>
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
