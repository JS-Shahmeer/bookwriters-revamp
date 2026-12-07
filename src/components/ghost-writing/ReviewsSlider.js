import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { accentLastWords } from "@/lib/text";
import Carousel from "@/components/site/Carousel";
import { SectionQuoteCta } from "./SweepButtons";

const initials = (name) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/** Testimonials: a feature image beside a two-up auto-playing slider. */
export default function ReviewsSlider({ eyebrow, title, image, testimonials, cta }) {
  return (
    <section className="overflow-hidden bg-cream/70 pb-12 pt-16">
      <div className="text-center">
        <p className="mb-2 text-sm uppercase tracking-[4px] text-sage poppins-medium">{eyebrow}</p>
        <h2 className="text-4xl font-bold text-sage md:text-5xl">{accentLastWords(title)}</h2>
      </div>

      <div className="mx-auto mt-10 grid w-[92vw] max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Image src={image} alt="" sizes="30vw" className="hidden w-full max-w-sm justify-self-center rounded-3xl md:block" />

        <Carousel slidesToShow={2}>
          {testimonials.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col gap-6 bg-white p-7 shadow-[0_0_22px_-5px_rgba(0,0,0,0.11)] sm:flex-row sm:items-center"
            >
              <span
                aria-hidden="true"
                className="flex size-20 shrink-0 items-center justify-center rounded-full bg-navy text-2xl text-white poppins-semibold"
              >
                {initials(review.name)}
              </span>
              <div>
                <div className="flex gap-1 text-sage" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, star) => (
                    <Star key={star} aria-hidden="true" className="size-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm italic text-black/80">
                  <p>{review.text}</p>
                </blockquote>
                <figcaption className="mt-4">
                  <span className="block text-base text-sage poppins-bold">{review.name}</span>
                  <span className="text-xs text-black/50 poppins-medium">{review.location}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </Carousel>
      </div>
      <SectionQuoteCta label={cta} className="mt-10" />
    </section>
  );
}
