import React, { Fragment } from "react";

/**
 * Static section heading that sits on one line (it only wraps when the screen is too narrow).
 * `lines` is an array of arrays of { text, className?, accent? } segments, joined in order.
 * Accent segments render in the orange script font.
 */
export default function InlineHeading({ as: Tag = "h2", lines, className = "" }) {
  return (
    <Tag className={`flex flex-wrap items-baseline gap-x-[0.3em] ${className}`}>
      {lines.flat().map((segment) => (
        <Fragment key={segment.text}>
          <span data-plain={segment.accent ? undefined : ""} className={segment.className}>
            {segment.text}
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
