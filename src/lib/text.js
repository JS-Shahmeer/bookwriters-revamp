import React from "react";

// Content props may be plain strings (often padded with spaces) or JSX; only strings are trimmed.
export const trimText = (value) => (typeof value === "string" ? value.trim() : value);

// Wraps the last `count` words of a heading string in a cursive accent span
// (styled via .font-accent / "Kaushan Script" in src/styles/style.css).
export function accentLastWords(text, count = 2) {
  if (typeof text !== "string" || !text.trim()) return text;

  const words = text.trim().split(/\s+/);

  if (words.length <= count) {
    return <span className="font-accent">{text}</span>;
  }

  const head = words.slice(0, -count).join(" ");
  const tail = words.slice(-count).join(" ");

  return (
    <React.Fragment>
      {head}{" "}
      <span className="font-accent">{tail}</span>
    </React.Fragment>
  );
}
