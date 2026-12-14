import React from "react";
import Image from "next/image";
import { PLATFORM_LOGOS } from "./siteContent";

const REPEATS = 4;

export default function LogoMarquee() {
  const track = Array.from({ length: REPEATS }, () => PLATFORM_LOGOS).flat();

  return (
    <section aria-label="Publishing platforms" className="overflow-hidden border-y border-black/5 bg-white py-3">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...track, ...track].map((logo, index) => (
          <div
            key={index}
            aria-hidden={index >= track.length}
            className="flex h-[72px] w-[170px] shrink-0 items-center justify-center px-4"
          >
            <Image src={logo.src} alt={logo.alt} className="max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}
