import Link from "next/link";
import React from "react";
import { accentLastWords } from "@/lib/text";

const BookPublishingSectionOne = ({
  badgeText,
  headingOne,
  headingTwo,
  paragraph,
  primaryBtnText,
  primaryBtnLink,
  secondaryBtnText,
  secondaryBtnLink,
}) => {
  return (
    <section className="book-publishing-section-one bg-cover bg-no-repeat py-14">
      <div className="global-container">
        <div className="md:w-2/3">
          {/* Badge */}
          {badgeText && (
            <h3 className="text-white py-1 px-4 bg-sage w-max rounded-full mb-5 md:text-base text-[12px] poppins-medium">
              {accentLastWords(badgeText)}
            </h3>
          )}

          {/* Headings */}
          {headingOne && (
            <h2 className="text-white poppins-semibold md:text-4xl text-3xl mb-4">
              {accentLastWords(headingOne)}
            </h2>
          )}
          {headingTwo && (
            <h3 className="text-orange-400 poppins-semibold md:text-2xl text-xl mb-6">
              {accentLastWords(headingTwo)}
            </h3>
          )}

          {/* Paragraph */}
          {paragraph && (
            <p className="text-white text-base leading-relaxed mb-6">{paragraph}</p>
          )}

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

export default BookPublishingSectionOne;
