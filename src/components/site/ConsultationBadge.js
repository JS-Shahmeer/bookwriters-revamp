"use client";
import React, { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { useQuotePopup } from "./QuotePopup";

const LABEL = "Free Consultation • Book a Call • ";

export default function ConsultationBadge() {
  const openQuote = useQuotePopup();
  const pathId = useId();

  return (
    <button
      type="button"
      onClick={openQuote}
      aria-label="Book a free consultation"
      className="group relative block size-32 cursor-pointer rounded-full bg-sage text-white shadow-2xl"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id={pathId} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text className="fill-white text-[16px] uppercase tracking-[0.18em] poppins-semibold">
          <textPath href={`#${pathId}`}>{LABEL}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-white text-navy transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-6 w-6" />
      </span>
    </button>
  );
}
