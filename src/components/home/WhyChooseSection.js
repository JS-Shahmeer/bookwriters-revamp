import React from "react";
import Image from "next/image";
import ChooseImage from "../../../public/homepage-assets/section-four/section-four-right.webp";
import InlineHeading from "@/components/site/InlineHeading";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import { WHY_CHOOSE_HEADING } from "@/components/site/siteContent";

const DEFAULT_WHY = {
  title: "Written With Your",
  accent: "Voice First",
  text: "Good ghostwriting starts with listening. We get to know your idea, your audience and the way you talk before a single chapter is drafted. From there, we work as your writing partner and sounding board, whether you are building a fictional world or telling the story of your own life.",
};

/**
 * `image` swaps the default book mockup for a page's own illustration.
 * `heading` and `why` let a service page use its own wording.
 */
export default function WhyChooseSection({ image, heading = WHY_CHOOSE_HEADING, why = DEFAULT_WHY }) {
  return (
    <section className="overflow-hidden py-14">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <InlineHeading
          lines={heading} className="text-3xl leading-tight md:text-5xl xl:text-[clamp(3rem,4.4vw,72px)] poppins-bold" />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl leading-tight text-navy md:text-[clamp(2rem,4.6vh,48px)]">
              {why.title} <span className="text-sage">{why.accent}</span>
            </h2>
            <p className="mt-5 text-navy/80">
              {why.text}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-[30px]">
              <QuoteButton />
              <LiveChatButton variant="dark" />
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src={image ?? ChooseImage}
              alt="Professional book writers for authors in the USA"
              className={`h-auto w-full object-contain lg:w-auto ${image ? "max-h-[48vh]" : "max-h-[36vh]"}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
