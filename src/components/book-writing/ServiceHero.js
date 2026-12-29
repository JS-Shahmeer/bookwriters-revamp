import React from "react";
import Image from "next/image";
import { BookOpenCheck } from "lucide-react";
import { HERO_BADGES, STATS } from "@/components/site/siteContent";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import BookFan from "./BookFan";
import ConsultationBadge from "@/components/site/ConsultationBadge";
import CountUp from "@/components/site/CountUp";
import TrustedBy from "@/components/site/TrustedBy";

const AUTHORS_STAT = STATS[0];

/**
 * Banner for the Book Writing service pages: headline/description slot, CTAs and award badges on the left,
 * a fanned book stack with a stat card and consultation badge on the right.
 */
export default function ServiceHero({ title, description, bookCover, image, nextSectionId }) {
  return (
    <section className="relative isolate flex min-h-screen flex-col overflow-hidden bg-navy pt-28 lg:pt-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 size-[520px] rounded-full bg-sage/10 blur-[120px]" />
        <div className="absolute -bottom-48 right-0 size-[560px] rounded-full bg-sage/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="flex flex-1 items-center pb-4">
      <div className="mx-auto grid w-[90vw] max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="text-white">
          {title}
          <p className="mt-5 max-w-xl text-lg text-white/80 [&_a]:text-sage [&_a]:underline">{description}</p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <QuoteButton />
            <LiveChatButton />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-5">
            <span className="basis-full text-xs uppercase tracking-[0.25em] text-white/50 poppins-semibold xl:basis-auto">
              Award-winning team
            </span>
            {/* One row at every width: the label takes its own line until there is room beside it. */}
            <div className="flex w-full flex-nowrap items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-6">
              {HERO_BADGES.map((badge) => (
                <Image
                  key={badge.alt}
                  src={badge.src}
                  alt={badge.alt}
                  className="h-11 w-11 shrink-0 object-contain opacity-80 transition-opacity hover:opacity-100 sm:h-12 sm:w-12"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          {image ? (
            <Image src={image} alt="" priority className="h-auto w-full" />
          ) : (
            <BookFan cover={bookCover} />
          )}

          <div
            className={`absolute z-20 hidden animate-float items-center gap-3 rounded-2xl bg-white p-4 shadow-2xl sm:flex ${
              image ? "-bottom-20 right-0" : "bottom-6 left-2"
            }`}
            style={{ animationDelay: "1.5s" }}
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-sage/15 text-sage">
              <BookOpenCheck className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-2xl leading-none text-navy poppins-bold">
                <CountUp value={AUTHORS_STAT.value} suffix={AUTHORS_STAT.suffix} />
              </span>
              <span className="text-xs text-black/60 poppins-medium">{AUTHORS_STAT.label}</span>
            </span>
          </div>

          <div className={`absolute right-0 z-20 hidden sm:block ${image ? "-top-28" : "-top-4"}`}>
            <ConsultationBadge />
          </div>
        </div>
      </div>
      </div>

      <TrustedBy />

      <a
        href={`#${nextSectionId}`}
        aria-label="Scroll to next section"
        className="absolute bottom-32 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border-2 border-white/40 pt-2 transition-colors hover:border-sage md:flex"
      >
        <span className="h-2.5 w-1 animate-bounce rounded-full bg-white" />
      </a>
    </section>
  );
}
