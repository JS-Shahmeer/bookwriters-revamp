import React from "react";
import Image from "next/image";
import { PLATFORM_LOGOS } from "./siteContent";

/** "Trusted by" strip pinned to the bottom of a hero: heading, divider, then the platform logos on a white bar. */
export default function TrustedBy() {
  return (
    <div className="border-t border-white/15 bg-navy/30 backdrop-blur-sm">
      <div className="mx-auto flex w-[92vw] max-w-7xl flex-col items-center gap-4 py-5 text-white lg:flex-row lg:gap-8">
        <p className="shrink-0 text-center font-serif text-lg leading-snug lg:text-left lg:text-xl">
          Trusted by Leading
          <br />
          Authors &amp; Publishers
        </p>
        <span aria-hidden="true" className="hidden h-12 w-px bg-white/30 lg:block" />
        <ul className="flex w-full flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-xl bg-white px-6 py-3 lg:justify-between">
          {PLATFORM_LOGOS.map((logo) => (
            <li key={logo.alt}>
              <Image src={logo.src} alt={logo.alt} className="h-9 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
