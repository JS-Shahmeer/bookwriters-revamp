import React from "react";
import Image from "next/image";
import Logo from "../../../public/logo/inkspire-stacked-light.png";
import { WORK_SAMPLES } from "@/components/site/siteContent";

const SIDE_COVER =
  "absolute left-1/2 top-1/2 aspect-[3/4] w-[140px] overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/10 transition-all duration-700 ease-out sm:w-[185px]";

export default function BookFan({ cover }) {
  const [leftBook, rightBook] = [WORK_SAMPLES[0], WORK_SAMPLES[3]];

  return (
    <div className="group relative mx-auto h-[360px] w-full max-w-[540px] sm:h-[460px]">
      <div className="absolute left-1/2 top-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/30 blur-3xl sm:size-[380px]" />
      <div className="absolute left-1/2 top-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:size-[430px]" />

      <div className={`${SIDE_COVER} -translate-x-[118%] -translate-y-[44%] -rotate-12 group-hover:-translate-x-[135%] group-hover:-rotate-[18deg]`}>
        <Image src={leftBook.img} alt="" className="size-full object-cover" />
      </div>
      <div className={`${SIDE_COVER} translate-x-[18%] -translate-y-[44%] rotate-12 group-hover:translate-x-[35%] group-hover:rotate-[18deg]`}>
        <Image src={rightBook.img} alt="" className="size-full object-cover" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 flex aspect-[3/4] w-[180px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-between overflow-hidden rounded-l-sm rounded-r-xl bg-gradient-to-br from-navy to-[color-mix(in_srgb,var(--color-navy)_55%,black)] px-5 py-7 text-center text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-out group-hover:-translate-y-[56%] sm:w-[235px]">
        <span className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 to-transparent" />
        <span className="absolute inset-3 rounded-md border border-mustard/40" />
        <Image src={Logo} alt="" className="relative w-28 object-contain sm:w-32" />
        <div className="relative font-['Playfair',serif] text-xl leading-tight sm:text-2xl">
          {cover.title}
          <span className="block font-['Dancing_Script',cursive] font-semibold text-2xl text-sage sm:text-3xl">{cover.accent}</span>
        </div>
        <span className="relative text-[10px] uppercase tracking-[0.3em] text-white/60">Inkspire Publisher</span>
      </div>
    </div>
  );
}
