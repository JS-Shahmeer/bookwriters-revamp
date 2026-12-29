import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import { QuoteButton } from "@/components/site/Buttons";

function FeatureCard({ feature }) {
  return (
    <article className="group rounded-2xl border border-gray-300 bg-white p-7 transition-colors duration-300 hover:bg-sage">
      <span className="flex size-14 items-center justify-center rounded-full bg-sage transition-colors group-hover:bg-white/25">
        <Image src={feature.icon} alt="" className="h-7 w-7 object-contain group-hover:animate-shake" />
      </span>
      <h3 className="mt-5 text-2xl text-navy transition-colors group-hover:text-white group-hover:[&_.font-accent]:!text-white">
        {accentLastWords(feature.title)}
      </h3>
      <p className="mt-3 text-black/75 transition-colors group-hover:text-white">{feature.description}</p>
    </article>
  );
}

export default function FeaturesSection({ title, description, middleImage, features }) {
  const middle = Math.ceil(features.length / 2);
  const columns = [features.slice(0, middle), features.slice(middle)];

  return (
    <section className="py-14">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl leading-tight text-navy md:text-4xl xl:text-5xl poppins-bold">{title}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-black/80">{description}</p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,0.8fr)_1fr]">
          <div className="space-y-8">
            {columns[0].map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
          <div className="hidden justify-center lg:flex">
            <Image src={middleImage} alt="" className="w-full animate-float object-contain" />
          </div>
          <div className="space-y-8">
            {columns[1].map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <QuoteButton label="Get a Free Quote" />
        </div>
      </div>
    </section>
  );
}
