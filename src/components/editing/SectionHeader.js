import React from "react";

/** Centered section title: optional small eyebrow, a heading whose `accent` renders in the orange script, optional subtitle. */
export default function SectionHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && (
        <p className="text-sm uppercase tracking-[0.35em] text-navy poppins-semibold">{eyebrow}</p>
      )}
      <h2 className="mt-2 text-4xl leading-tight text-navy md:text-[clamp(2.5rem,5.4vh,56px)]">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {subtitle && <p className="mx-auto mt-4 w-full text-lg text-navy/80 md:w-4/5">{subtitle}</p>}
    </div>
  );
}
