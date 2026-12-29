import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { DisplayHeading, EbookSection, Eyebrow, GoldLine } from "./Editorial";
import { EbookActions } from "./EbookButtons";

/** Checklist of what the client receives, beside an illustration. */
export default function DeliverablesSplit({ eyebrow, title, items, image, imageAlt }) {
  return (
    <EbookSection className="py-[60px] lg:py-[75px]">
      <div className="grid items-center gap-[38px] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-[70px]">
        <div>
          <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>
          <DisplayHeading className="text-[34px] md:text-[clamp(38px,4vw,58px)]">{title}</DisplayHeading>
          <GoldLine className="my-[22px]" />
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item} className="flex gap-2.5 leading-[1.75] text-black/80">
                <Check aria-hidden="true" strokeWidth={1.5} className="mt-1.5 size-4 shrink-0 text-sage" />
                {item}
              </li>
            ))}
          </ul>
          <EbookActions className="mt-9" />
        </div>
        <Image src={image} alt={imageAlt} sizes="(min-width: 1024px) 700px, 90vw" className="h-auto w-full" />
      </div>
    </EbookSection>
  );
}
