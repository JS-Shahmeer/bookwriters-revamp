import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";
import { STATS } from "@/components/site/siteContent";
import CountUp from "@/components/site/CountUp";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";

export default function IntroSection({ title, subtitle, description, image }) {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl leading-tight text-black md:text-[46px] poppins-bold">
              {accentLastWords(title)}
            </h2>
            <h3 className="mt-4 text-xl text-sage poppins-semibold">{subtitle}</h3>
            <p className="mt-6 text-black/80 [&_a]:text-sage [&_a]:underline">{description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteButton label="Start My Book" />
              <LiveChatButton variant="dark" />
            </div>
          </div>
          <div className="flex justify-center">
            <Image src={image} alt="" className="h-auto w-full max-w-md animate-float object-contain" />
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-y-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="flex w-1/2 animate-float flex-col items-center text-center md:w-auto"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <h5 className="text-4xl text-navy md:text-[46px] poppins-bold">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </h5>
              <span className="mt-2 text-sm uppercase tracking-wide text-black/70 poppins-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
