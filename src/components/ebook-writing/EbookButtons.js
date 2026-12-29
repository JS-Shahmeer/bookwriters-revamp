"use client";
import React from "react";
import { useQuotePopup } from "@/components/site/QuotePopup";

const buttonBase =
  "inline-flex min-h-12 cursor-pointer items-center justify-center border px-[26px] text-xs uppercase tracking-[.12em] transition-colors duration-300 poppins-bold max-sm:w-full sm:min-w-[180px]";

// `light` versions are for dark (navy) backgrounds.
const STYLES = {
  default: {
    primary: "border-sage bg-sage text-white hover:border-navy hover:bg-navy",
    outline: "border-sage text-navy hover:bg-sage hover:text-white",
  },
  light: {
    primary: "border-sage bg-sage text-white hover:border-white hover:bg-white hover:text-navy",
    outline: "border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
  },
};

/** Square call-to-action button that opens the site's quote form popup. */
export function QuoteCta({ label = "Get a Free Quote", light = false, className = "" }) {
  const openQuote = useQuotePopup();
  return (
    <button type="button" onClick={openQuote} className={`${buttonBase} ${STYLES[light ? "light" : "default"].primary} ${className}`}>
      {label}
    </button>
  );
}

/** "Start My Ebook" button (opens the quote popup). */
export function EbookActions({ light = false, className = "" }) {
  return (
    <div className={`flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      <QuoteCta label="Start My Ebook" light={light} />
    </div>
  );
}
