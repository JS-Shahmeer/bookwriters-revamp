"use client";
import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useQuotePopup } from "./QuotePopup";

export const foldButtonClass =
  "relative cursor-pointer overflow-hidden rounded-[.5em] bg-sage text-white shadow-lg animate-ring-pulse poppins-medium " +
  "before:absolute before:right-0 before:top-0 before:size-0 before:transition-all before:duration-300 " +
  "before:bg-[linear-gradient(225deg,var(--color-cream)_50%,color-mix(in_srgb,var(--color-sage)_65%,black)_50%)] hover:before:size-5";

export function QuoteButton({ label = "Get a Free Quote", className = "", arrow = false }) {
  const openQuote = useQuotePopup();
  return (
    <button type="button" onClick={openQuote} className={`${foldButtonClass} px-7 py-3.5 ${className}`}>
      {arrow ? (
        <span className="inline-flex items-center gap-2">
          {label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : (
        label
      )}
    </button>
  );
}

const liveChatVariants = {
  light: "text-white hover:bg-sage",
  dark: "text-sage hover:bg-sage hover:text-white",
};

/** Opens the Tawk live chat widget, falling back to the contact page when it hasn't loaded. */
export function openLiveChat() {
  if (window.Tawk_API?.maximize) window.Tawk_API.maximize();
  else window.location.href = "/contact-us";
}

export function LiveChatButton({ variant = "light", icon = false }) {
  return (
    <button
      type="button"
      onClick={openLiveChat}
      className={`cursor-pointer rounded-[.5em] border-2 border-sage px-7 py-3 transition poppins-medium ${icon ? "inline-flex items-center gap-2" : ""} ${liveChatVariants[variant]}`}
    >
      Live Chat
      {icon && <MessageCircle className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
