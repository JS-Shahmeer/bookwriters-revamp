import React from "react";
import Image from "next/image";
import { DisplayHeading, EbookSection, Eyebrow, GoldLine, OrnateFrame } from "./Editorial";
import { QuoteCta } from "./EbookButtons";

/** Editorial copy beside a gold-framed photo; `imageFirst` puts the photo on the left, `cta` adds a quote button, `art` shows a transparent illustration unframed. */
export default function OverviewSplit({ eyebrow, title, paragraphs, image, imageAlt, cta, imageFirst = false, art = false }) {
  return (
    <EbookSection>
      <div
        className={`grid items-center gap-[38px] ${
          art ? "lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-14" : "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20"
        }`}
      >
        <div className={imageFirst ? "lg:order-2" : ""}>
          <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>
          <DisplayHeading className="text-[34px] md:text-[clamp(38px,4vw,58px)]">{title}</DisplayHeading>
          <GoldLine className="my-[22px]" />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[430px] text-[17px] leading-[1.85] text-black/70">
              {paragraph}
            </p>
          ))}
          {cta && <QuoteCta label={cta} className="mt-8" />}
        </div>
        {art ? (
          <Image src={image} alt={imageAlt} sizes="(min-width: 1024px) 660px, 90vw" className="h-auto w-full" />
        ) : (
          <OrnateFrame image={image} alt={imageAlt} className={imageFirst ? "lg:order-1" : ""} />
        )}
      </div>
    </EbookSection>
  );
}
