import React from "react";
import Image from "next/image";
import ChooseImage from "../../../public/homepage-assets/section-four/section-four-right.webp";
import ScrollSlideHeading from "@/components/site/ScrollSlideHeading";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import { WHY_CHOOSE_HEADING } from "@/components/site/siteContent";

export default function WhyChooseSection() {
  return (
    <section className="overflow-hidden py-14">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <ScrollSlideHeading
          lines={WHY_CHOOSE_HEADING}
          className="text-[2.6rem] leading-[1.15] md:text-7xl xl:text-[clamp(4rem,9vh,96px)]"
        />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl leading-tight text-navy md:text-[clamp(2rem,4.6vh,48px)]">
              Written With
              <br />
              Your <span className="text-sage">Voice First</span>
            </h2>
            <p className="mt-5 text-navy/80">
              Imagine working with someone who truly gets your idea. That’s how every project starts
              at Nexell. We are your co-author, your sounding board and your creative motivator,
              whether you want to build a fictional world or tell a life story filled with emotion.
              Our writers have helped hundreds of American authors go from notebook scribbles to a
              published book.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-[30px]">
              <QuoteButton />
              <LiveChatButton variant="dark" />
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src={ChooseImage}
              alt="Professional book writers in the USA"
              className="h-auto max-h-[36vh] w-full object-contain lg:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
