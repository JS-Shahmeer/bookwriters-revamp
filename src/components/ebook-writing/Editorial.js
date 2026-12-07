import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

/** Small spaced-out uppercase label above a heading (a div, since the site forces every <p> into Lora). */
export function Eyebrow({ as: Tag = "div", className = "", children }) {
  return (
    <Tag className={`text-base uppercase tracking-[.2em] text-sage poppins-semibold md:text-[22px] ${className}`}>
      {children}
    </Tag>
  );
}

/** Short hairline rule used under headings. */
export function GoldLine({ className = "" }) {
  return <span aria-hidden="true" className={`block h-px w-[54px] bg-mustard ${className}`} />;
}

/** Large editorial heading; the last two words take the accent font. `light` is for dark backgrounds. */
export function DisplayHeading({ as: Tag = "h2", light = false, className = "", children }) {
  return (
    <Tag
      className={`font-medium leading-[1.08] tracking-[-.025em] [&_span]:text-sage ${light ? "text-white" : "text-navy"} ${className}`}
    >
      {accentLastWords(children)}
    </Tag>
  );
}

/** Centered eyebrow, heading and optional intro used to open a section. */
export function SectionHeading({ eyebrow, title, text, className = "mb-12 md:mb-[58px]" }) {
  return (
    <div className={`mx-auto max-w-[780px] text-center ${className}`}>
      <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>
      {title && <DisplayHeading className="text-[34px] md:text-[clamp(34px,4vw,56px)]">{title}</DisplayHeading>}
      {text && <p className="mx-auto mt-[22px] max-w-[680px] leading-[1.85] text-black/65">{text}</p>}
    </div>
  );
}

const IMAGE_SIZES = "(min-width: 992px) 600px, 90vw";

/** Photo inside a thin gold border with a second inset hairline drawn over it. */
export function OrnateFrame({ image, alt, className = "" }) {
  return (
    <div
      className={`relative border border-mustard p-3.5 before:pointer-events-none before:absolute before:inset-[22px] before:z-10 before:border before:border-mustard/50 ${className}`}
    >
      <Image src={image} alt={alt} sizes={IMAGE_SIZES} className="h-80 w-full object-cover md:h-[420px]" />
    </div>
  );
}

/** Photo inside a single thin gold border. */
export function SimpleFrame({ image, alt, className = "" }) {
  return (
    <div className={`border border-mustard p-3 ${className}`}>
      <Image src={image} alt={alt} sizes={IMAGE_SIZES} className="h-80 w-full object-cover md:h-[420px]" />
    </div>
  );
}

/** Standard section shell: hairline top border, vertical rhythm and the 1320px container. */
export function EbookSection({ id, className = "py-[60px] lg:py-20", children }) {
  return (
    <section id={id} className={`border-t border-black/10 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">{children}</div>
    </section>
  );
}
