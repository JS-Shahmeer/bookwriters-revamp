import React from "react";
import { DisplayHeading, GoldLine } from "./Editorial";
import { EbookActions } from "./EbookButtons";

// Soft paper texture built from the palette: warm blotches over cream plus faint ruled lines.
const PAPER_BACKGROUND =
  "bg-cream bg-[radial-gradient(circle_at_12%_20%,rgba(255,255,255,0.7),transparent_35%),radial-gradient(circle_at_85%_75%,rgba(255,255,255,0.6),transparent_40%),repeating-linear-gradient(0deg,transparent_0_31px,rgba(0,0,0,0.035)_31px_32px)]";

/** Centered closing banner on a paper-textured background. */
export default function EbookCta({ title, text }) {
  return (
    <section className={`border-t border-black/10 px-5 py-[65px] text-center sm:px-8 lg:py-20 ${PAPER_BACKGROUND}`}>
      <div className="mx-auto max-w-[680px]">
        <DisplayHeading className="text-4xl md:text-[clamp(38px,4vw,58px)]">{title}</DisplayHeading>
        <GoldLine className="mx-auto my-[26px]" />
        <p className="mx-auto max-w-[520px] leading-[1.8] text-black/65">{text}</p>
        <EbookActions className="mt-[34px] justify-center" />
      </div>
    </section>
  );
}
