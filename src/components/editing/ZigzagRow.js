import React from "react";
import Image from "next/image";
import { CallIconButton, QuoteButton } from "@/components/site/Buttons";

/**
 * Text block beside an image; `reverse` puts the image first on large screens.
 * `framed` draws the navy corner frame and fades the image in on hover.
 */
export default function ZigzagRow({
  eyebrow,
  title,
  paragraphs,
  badge,
  image,
  reverse = false,
  framed = false,
  ctaLabel = "Read More",
  children,
}) {
  return (
    <div className="grid items-center gap-10 py-8 lg:grid-cols-2">
      <div className={reverse ? "lg:order-2" : ""}>
        {eyebrow && (
          <p className="mb-3 uppercase tracking-[0.2em] text-sage poppins-semibold [&_a]:underline">{eyebrow}</p>
        )}
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-3xl leading-snug text-black md:text-4xl">{title}</h2>
          {badge && (
            <span className="mt-2 shrink-0 rounded-full bg-navy px-4 py-2 text-sm text-white poppins-semibold">
              {badge}
            </span>
          )}
        </div>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="py-[18px] leading-[2] text-black/80 [&_a]:text-sage [&_a]:underline">
            {paragraph}
          </p>
        ))}
        {children}
        <div className="mt-4 flex items-center gap-4">
          <QuoteButton label={ctaLabel} />
          <CallIconButton />
        </div>
      </div>

      <div className={`relative ${reverse ? "lg:order-1" : ""}`}>
        {framed && (
          <span aria-hidden="true" className="absolute left-0 top-0 size-[200px] border-l-[3px] border-t-[3px] border-navy" />
        )}
        <Image
          src={image}
          alt=""
          className={`relative mx-auto w-full rounded-lg object-cover ${
            framed ? "p-[30px] opacity-70 transition-opacity duration-300 hover:opacity-100" : "max-w-md"
          }`}
        />
      </div>
    </div>
  );
}
