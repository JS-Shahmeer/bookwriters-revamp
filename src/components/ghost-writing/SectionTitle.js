import React from "react";
import { accentLastWords } from "@/lib/text";

/** Centred section title in the brand accent colour, with an optional lead paragraph. */
export default function SectionTitle({ title, text, light = false, className = "" }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <h2 className={`text-4xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-sage"}`}>
        {accentLastWords(title)}
      </h2>
      {text && <p className={`mt-6 md:mt-8 ${light ? "text-white/85" : "text-black/75"}`}>{text}</p>}
    </div>
  );
}
