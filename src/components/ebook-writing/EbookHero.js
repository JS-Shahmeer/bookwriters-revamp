import React from "react";
import Image from "next/image";
import { DisplayHeading, GoldLine } from "./Editorial";
import { EbookActions } from "./EbookButtons";

/** Navy two-column banner (matching the footer): title stack and calls to action on the left, product art on the right. */
export default function EbookHero({ title, subtitle, paragraphs, image, imageAlt }) {
  return (
    <section className="bg-navy pb-[58px] pt-36 lg:pb-[70px] lg:pt-44">
      <div className="mx-auto grid max-w-[1280px] items-center gap-[34px] px-5 text-center sm:px-8 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:text-left">
        <div className="mx-auto max-w-[680px] lg:mx-0 lg:max-w-[540px]">
          <DisplayHeading as="h1" light className="text-[44px] !leading-[.96] sm:text-[clamp(48px,5vw,64px)]">
            {title}
          </DisplayHeading>
          <GoldLine className="mx-auto my-[18px] !w-12 lg:mx-0" />
          <DisplayHeading light className="mb-4 text-[28px] sm:text-[clamp(28px,3vw,38px)]">{subtitle}</DisplayHeading>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mx-auto mb-2.5 max-w-[520px] text-[15px] leading-[1.75] text-white/80 lg:mx-0">
              {paragraph}
            </p>
          ))}
          <EbookActions light className="mt-7 justify-center lg:justify-start" />
        </div>

        <div className="flex justify-center">
          <Image src={image} alt={imageAlt} priority sizes="(min-width: 1024px) 680px, 90vw" className="h-auto w-full max-w-[680px]" />
        </div>
      </div>
    </section>
  );
}
