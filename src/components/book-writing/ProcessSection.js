import React from "react";
import { Check } from "lucide-react";
import { accentLastWords } from "@/lib/text";
import { WHY_CHOOSE_HEADING } from "@/components/site/siteContent";
import InlineHeading from "@/components/site/InlineHeading";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";

export default function ProcessSection({
  leftTagline,
  leftTitle,
  leftDescription,
  leftDescription2,
  rightTagline,
  rightTitle,
  rightPara,
  steps,
  heading = WHY_CHOOSE_HEADING,
}) {
  return (
    <section className="overflow-hidden py-14">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <InlineHeading
          lines={heading} className="text-3xl leading-tight md:text-5xl xl:text-[clamp(3rem,4.4vw,72px)] poppins-bold" />

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="uppercase tracking-[0.2em] text-sage poppins-semibold">{leftTagline}</p>
            <h2 className="mt-3 text-4xl leading-tight text-black md:text-5xl">
              {accentLastWords(leftTitle)}
            </h2>
            <p className="mt-6 text-black/80">{leftDescription}</p>
            <p className="mt-4 text-black/80">{leftDescription2}</p>
            <div className="mt-10 flex flex-wrap items-center gap-[30px]">
              <QuoteButton />
              <LiveChatButton variant="dark" />
            </div>
          </div>

          <div className="rounded-3xl bg-navy p-8 text-white shadow-2xl md:p-10">
            <p className="uppercase tracking-[0.2em] text-mustard poppins-semibold">{rightTagline}</p>
            <h3 className="mt-3 text-3xl leading-snug">{rightTitle}</h3>
            <p className="mt-4 text-white/80">{rightPara}</p>
            <ul className="mt-8 space-y-5">
              {steps.map((step) => (
                <li key={step} className="flex items-start gap-4 poppins-medium">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sage">
                    <Check className="h-4 w-4" />
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
