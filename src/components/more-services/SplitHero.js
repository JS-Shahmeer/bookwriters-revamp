import React from "react";
import { Check } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";

const HERO_BACKGROUND = "/more-services-page-assets/hero-desk-shelf.webp";

/** Splits `text` so that each phrase in `accents` renders as an orange script span. */
function withAccents(text, accents) {
  return accents.reduce(
    (parts, accent) => {
      const index = parts.findIndex((part) => typeof part === "string" && part.includes(accent));
      if (index === -1) return parts;
      const [before, ...rest] = parts[index].split(accent);
      return [
        ...parts.slice(0, index),
        before,
        <span key={accent}>{accent}</span>,
        rest.join(accent),
        ...parts.slice(index + 1),
      ];
    },
    [text]
  );
}

/** Headline, checklist and CTAs on the left; lead form card on the right. */
export default function SplitHero({ title, highlight, accents = [], points, service }) {
  const headline = `${title.trim()} ${highlight.trim()}`;

  return (
    <section
      className="relative isolate flex min-h-[92vh] items-center bg-navy bg-cover bg-bottom pb-14 pt-32"
      style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-navy/30 to-navy/20" />

      <div className="mx-auto grid w-[88vw] max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="text-white">
          <h1 className="text-4xl leading-tight md:text-5xl xl:text-[clamp(2.5rem,5.6vh,58px)] poppins-bold">
            {withAccents(headline, accents)}
          </h1>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/90">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-sage text-sage">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <QuoteButton label="Start My Project" arrow />
            <LiveChatButton icon />
          </div>
        </div>

        <div className="w-full rounded-3xl bg-cream p-6 shadow-2xl md:p-8">
          <h2 className="mb-5 text-2xl text-navy md:text-3xl poppins-bold">
            Let’s Talk About <span>Your Book</span>
          </h2>
          <ContactForm service={service} />
        </div>
      </div>
    </section>
  );
}
