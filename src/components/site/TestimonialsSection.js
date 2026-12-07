import React from "react";
import { Quote, Star } from "lucide-react";
import Carousel from "./Carousel";
import ScrollSlideHeading from "./ScrollSlideHeading";
import { QuoteButton } from "./Buttons";

const DEFAULT_HEADING = [
  [{ text: "Hear it", className: "text-white [-webkit-text-stroke:2px_black]" }],
  [
    { text: "from", className: "text-navy" },
    { text: "Our Clients", className: "text-sage", accent: true },
  ],
];

const initials = (name) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/** @param {{ testimonials: { name: string, location?: string, text: string }[], headingLines?: object[][], cta?: string }} props */
export default function TestimonialsSection({ testimonials, headingLines = DEFAULT_HEADING, cta }) {
  return (
    <section className="overflow-hidden bg-cream/60 pb-28 pt-20">
      <div className="mx-auto w-[92vw]">
        <p className="text-center text-xl uppercase tracking-[0.3em] text-sage poppins-semibold">
          Our Reviews
        </p>
        <ScrollSlideHeading
          as="h3"
          lines={headingLines}
          lineClassName="justify-center"
          className="mt-4 text-center text-6xl leading-none md:text-7xl xl:text-[90px] poppins-bold"
        />

        <div className="mt-20">
          <Carousel>
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="group relative flex h-full min-h-[400px] flex-col rounded-2xl border border-gray-300 bg-white p-8 transition-colors duration-300 hover:bg-sage"
              >
                <figcaption className="flex items-center gap-4">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-navy text-xl text-white poppins-bold">
                    {initials(testimonial.name)}
                  </span>
                  <div>
                    <p className="text-lg text-navy transition-colors group-hover:text-white poppins-bold">
                      {testimonial.name}
                    </p>
                    {testimonial.location && (
                      <p className="text-sm text-black/60 transition-colors group-hover:text-white/80">
                        {testimonial.location}
                      </p>
                    )}
                    <div className="mt-1 flex gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} className="h-4 w-4 fill-[#ffd832] text-[#ffd832]" />
                      ))}
                    </div>
                  </div>
                </figcaption>
                <blockquote className="mt-6 flex-1 text-black/75 transition-colors group-hover:text-white">
                  <p>“{testimonial.text}”</p>
                </blockquote>
                <Quote className="ml-auto h-12 w-12 fill-coral text-coral transition-colors group-hover:fill-white group-hover:text-white" />
              </figure>
            ))}
          </Carousel>
        </div>

        {cta && (
          <div className="mt-14 text-center">
            <QuoteButton label={cta} />
          </div>
        )}
      </div>
    </section>
  );
}
