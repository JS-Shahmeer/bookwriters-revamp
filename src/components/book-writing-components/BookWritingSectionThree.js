import Link from "next/link";
import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const BookWritingSectionThree = ({
  tagline,
  title,
  description,
  buttons = [],
  sideImage,
  features = [],
}) => {
  return (
    <section className="book-writing-section-three relative md:py-20 py-6 flex items-center">
      <div className="global-container relative z-[2]">
        <div className="flex flex-col md:justify-between md:flex-row gap-24">
          {/* Left side */}
          <div className="md:w-1/2 flex flex-col gap-2">
            {tagline && (
              <h3 className="text-sage uppercase poppins-semibold text-lg">
                {accentLastWords(tagline)}
              </h3>
            )}

            <h2 className="text-navy poppins-semibold md:text-4xl text-3xl">
              {accentLastWords(title)}
            </h2>

            {description && <p className="text-navy">{description}</p>}

            {buttons.length > 0 && (
              <div className="flex gap-4 flex-wrap mt-4">
                {buttons.map((btn, i) => (
                  <Link
                    key={i}
                    href={btn.href || "/contact-us"}
                    className={`${btn.bg} ${btn.textColor} poppins-semibold py-3 px-6 rounded-full`}
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            )}

            {sideImage && (
              <div className="flex items-center justify-end mt-4">
                <Image src={sideImage} alt="Fiction Writer near me" />
              </div>
            )}
          </div>

          {/* Right side - features */}
          <div className="md:w-1/2 flex flex-col gap-3">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-gray-200 border-l-8 py-4 px-6 border-[#f2cc8f] hover:border-[#fb8500] hover:bg-[#f2cc8f] transition-all hover:-translate-x-10"
              >
                <h3 className="text-xl poppins-semibold mb-3 text-[#3d405b]">
                  {accentLastWords(feature.title)}
                </h3>
                <p className="text-[#3d405b] text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookWritingSectionThree;
