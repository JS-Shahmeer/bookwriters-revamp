"use client";
import React from "react";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/navigation";
import { openLiveChat } from "@/components/site/Buttons";
import { useQuotePopup } from "@/components/site/QuotePopup";

// Square buttons whose hover colour sweeps in from the left (a ::before layer growing to full width).
const BASE =
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden border-2 px-6 py-3 capitalize shadow-[4px_8px_19px_-3px_rgba(0,0,0,0.27)] transition-colors duration-700 poppins-medium " +
  "before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-0 before:transition-[width] before:duration-700 hover:before:w-full";

const VARIANTS = {
  // Sage outline on dark backgrounds, fills with sage.
  outline: "border-sage text-white before:bg-sage",
  // Sage outline on light backgrounds, fills with sage.
  outlineDark: "border-sage text-navy before:bg-sage hover:text-white",
  // Solid sage, sweeps to white.
  solid: "border-sage bg-sage text-white before:bg-white hover:border-white hover:text-navy",
  // Solid sage on light backgrounds, sweeps to navy.
  solidDark: "border-sage bg-sage text-white before:bg-navy hover:border-navy",
};

const sweepClass = (variant, className) => `${BASE} ${VARIANTS[variant]} ${className}`;

export function QuoteSweepButton({ label = "Get a Free Quote", variant = "outline", className = "" }) {
  const openQuote = useQuotePopup();
  return (
    <button type="button" onClick={openQuote} className={sweepClass(variant, className)}>
      {label}
    </button>
  );
}

/** Centred quote button that closes a section; renders nothing without a label. */
export function SectionQuoteCta({ label, className = "mt-12" }) {
  if (!label) return null;
  return (
    <div className={`text-center ${className}`}>
      <QuoteSweepButton label={label} variant="solidDark" />
    </div>
  );
}

export function ChatSweepButton({ label = "Chat With Us", variant = "outline", className = "" }) {
  return (
    <button type="button" onClick={openLiveChat} className={sweepClass(variant, className)}>
      {label}
    </button>
  );
}

export function PhoneSweepButton({ variant = "solid", className = "" }) {
  return (
    <a href={PHONE_HREF} className={sweepClass(variant, className)}>
      <Phone className="h-4 w-4 -scale-x-100" />
      {PHONE_DISPLAY}
    </a>
  );
}
