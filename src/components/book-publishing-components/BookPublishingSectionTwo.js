import React from "react";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const BookPublishingSectionTwo = ({
  imageSrc,
  imageAlt = "",
  badgeText,
  heading,
  highlightedText,
  paragraphs = [],
  primaryBtnText,
  primaryBtnLink,
  secondaryBtnText,
  secondaryBtnLink,
}) => {
  return (
    <section className="book-publishing-section-two bg-cover bg-no-repeat py-10">
      <div className="global-container flex md:flex-row flex-col md:items-center md:justify-between gap-4">
        {/* Left Image */}
        <div className="md:w-1/2">
          {imageSrc && <Image src={imageSrc} alt={imageAlt} />}
        </div>

        {/* Right Content */}
        <div className="md:w-1/2">
          {/* Badge / Small Heading */}
          {badgeText && (
            <h3 className="uppercase text-sage mb-4">{accentLastWords(badgeText)}</h3>
          )}

          {/* Main Heading */}
          {heading && (
            <h2 className="text-navy poppins-semibold md:text-4xl text-3xl mb-4">
              {heading}{" "}
              {highlightedText && (
                <span className="text-sage">{highlightedText}</span>
              )}
            </h2>
          )}

          {/* Paragraphs */}
          {paragraphs.length > 0 &&
            paragraphs.map((para, idx) => (
              <p key={idx} className="text-navy mb-4">
                {para}
              </p>
            ))}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {primaryBtnText && primaryBtnLink && (
              <Link
                href={primaryBtnLink}
                className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium hover:opacity-90"
              >
                {primaryBtnText}
              </Link>
            )}
            {secondaryBtnText && secondaryBtnLink && (
              <Link
                href={secondaryBtnLink}
                className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium hover:opacity-90"
              >
                {secondaryBtnText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookPublishingSectionTwo;
