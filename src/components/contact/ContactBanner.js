import React from "react";

/** Full-bleed photo banner tinted navy, with a curved bottom edge and a dashed paper-plane flight path behind the title. */
export default function ContactBanner({ title, lead, accent, description }) {
  return (
    <section className="relative isolate overflow-hidden bg-[url(/contactpage-assets/contact-page-banner.webp)] bg-cover bg-center pb-28 pt-44 [clip-path:ellipse(170%_100%_at_50%_0%)] md:pb-56 md:pt-52 md:[clip-path:ellipse(95%_100%_at_50%_0%)] lg:[clip-path:ellipse(80%_100%_at_50%_0%)]">
      <div className="absolute inset-0 -z-10 bg-navy/85" />

      <div className="relative mx-auto w-[88vw] max-w-4xl text-center">
        <FlightPath />
        <h1 className="relative text-5xl leading-[1.1] text-white md:text-7xl">
          {title}
          <br />
          {lead} <span className="text-sage">{accent}</span>
        </h1>
        <p className="relative mx-auto mt-6 max-w-2xl text-lg text-white/85">{description}</p>
      </div>
    </section>
  );
}

/** Dashed loop around the title that lands in a paper plane below the text; decorative only. */
function FlightPath() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 380"
      fill="none"
      className="pointer-events-none absolute -top-10 left-1/2 hidden w-[600px] -translate-x-1/2 md:block"
    >
      <path
        d="M470 22C340 -8 170 14 140 110C112 205 205 318 400 334"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="10 9"
        strokeLinecap="round"
        className="text-white/30"
      />
      {/* Outer group positions the plane; the inner one floats, since a CSS transform would override the attribute. */}
      <g transform="translate(398 300)">
        <g className="animate-float text-mustard">
          <polygon points="0,6 118,30 34,40" fill="currentColor" />
          <polygon points="34,40 118,30 52,74" fill="currentColor" opacity="0.75" />
          <polygon points="34,40 52,74 40,50" fill="currentColor" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
