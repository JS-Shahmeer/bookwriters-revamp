import React from "react";
import Image from "next/image";
import { QuoteButton } from "@/components/site/Buttons";

/**
 * Text block beside an image; `reverse` puts the image first on large screens.
 * `framed` adds an orange accent tab behind the image (used for photos, not for cut-out collages).
 * `art` is for transparent illustrations: full column width, no corner rounding.
 */
export default function ZigzagRow({
  eyebrow,
  title,
  paragraphs,
  badge,
  image,
  reverse = false,
  framed = false,
  art = false,
  ctaLabel = "Read More",
  children,
}) {
  return (
    <div className="grid items-center gap-10 py-8 lg:grid-cols-2">
      <div className={reverse ? "lg:order-2" : ""}>
        {eyebrow && (
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-navy poppins-semibold [&_a]:underline">{eyebrow}</p>
        )}
        <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
          <h3 className="text-3xl leading-snug text-navy md:text-4xl">{title}</h3>
          {badge && (
            <span className="mt-2 shrink-0 rounded-full border border-sage px-4 py-2 text-sm text-sage poppins-semibold">
              {badge}
            </span>
          )}
        </div>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="py-[14px] leading-[1.9] text-navy/80 [&_a]:text-sage [&_a]:underline">
            {paragraph}
          </p>
        ))}
        {children}
        <div className="mt-4 flex items-center gap-4">
          <QuoteButton label={ctaLabel} arrow />
        </div>
      </div>

      <div className={`relative ${reverse ? "lg:order-1" : ""}`}>
        {framed && (
          <span
            aria-hidden="true"
            className={`absolute size-44 rounded-2xl bg-sage/30 ${reverse ? "-bottom-4 -left-4" : "-right-4 -top-4"}`}
          />
        )}
        <Image
          src={image}
          alt=""
          className={
            art ? "relative mx-auto h-auto w-full" : `relative mx-auto h-auto w-full rounded-2xl object-cover ${framed ? "shadow-xl" : "max-w-md"}`
          }
        />
      </div>
    </div>
  );
}
