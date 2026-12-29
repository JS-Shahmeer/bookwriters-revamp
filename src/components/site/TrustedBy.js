import React from "react";
import { PLATFORM_LOGOS } from "./siteContent";
import LogoItem from "./LogoItem";

// Each half of the sliding track repeats the logos so it is always wider than the bar.
const SLIDE_SET = [...PLATFORM_LOGOS, ...PLATFORM_LOGOS];

/** "Trusted by" strip pinned to the bottom of a hero: heading, divider, then the platform logos on a white bar. */
export default function TrustedBy() {
  return (
    <div className="border-t border-white/15 bg-navy/30 backdrop-blur-sm">
      <div className="mx-auto flex w-[92vw] max-w-[1400px] flex-col items-center gap-4 py-5 text-white lg:flex-row lg:gap-8">
        <p className="shrink-0 text-center font-serif text-lg leading-snug lg:text-left lg:text-xl">
          Trusted by Leading
          <br />
          Authors &amp; Publishers
        </p>
        <span aria-hidden="true" className="hidden h-12 w-px bg-white/30 lg:block" />

        {/* Below lg the logos slide past in a loop (it pauses on hover or touch). */}
        <div
          aria-label="Publishing platforms"
          className="w-full overflow-hidden rounded-xl bg-white py-4 motion-reduce:overflow-x-auto lg:hidden"
        >
          <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee [animation-duration:28s] hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((half) => (
              <ul key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center">
                {SLIDE_SET.map((logo, index) => (
                  <li key={`${logo.alt}-${index}`} className="flex h-10 shrink-0 items-center px-5">
                    <LogoItem logo={logo} className="h-8 w-auto object-contain" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          </div>
        </div>

        <ul className="hidden w-full flex-1 items-center justify-between gap-x-5 rounded-xl bg-white px-5 py-3 lg:flex">
          {PLATFORM_LOGOS.map((logo) => (
            <li key={logo.alt}>
              <LogoItem logo={logo} className="h-8 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
