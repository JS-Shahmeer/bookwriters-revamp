import React from "react";
import ScrollSlideHeading from "@/components/site/ScrollSlideHeading";

/** Centered section title with a giant faded word behind it. */
export default function SectionHeader({ title, subtitle, ghostWord }) {
  return (
    <div className="relative mb-16 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[34px] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-6xl uppercase leading-none text-navy/10 md:text-[88px] poppins-bold"
      >
        {ghostWord}
      </span>
      <ScrollSlideHeading
        as="h3"
        lines={[[{ text: title, className: "text-navy", accent: true }]]}
        lineClassName="justify-center"
        className="relative z-[1] text-5xl leading-tight md:text-[64px]"
      />
      {subtitle && <p className="mx-auto mt-4 w-full text-xl text-navy/80 md:w-4/5">{subtitle}</p>}
    </div>
  );
}
