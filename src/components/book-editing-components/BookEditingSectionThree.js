import React from "react";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const BookEditingSectionThree = ({
  tagline,
  heading,
  highlight,
  subheading,
  description,
  leftImg,
  alt,
  rightTitle,
  rightHighlight,
  rightDescription,
  buttonLabel = "Get Started",
  buttonHref = "/contact-us",
}) => {
  return (
    <section
      style={{
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      className="book-editing-section-three py-10 relative z-[1]"
    >
      <div className="global-container">
        {/* Top Content */}
        <div className="max-w-6xl mx-auto text-center text-white">
          {tagline && (
            <h3 className="text-xl poppins-medium text-sage mb-2">{accentLastWords(tagline)}</h3>
          )}
          <h2 className="poppins-semibold md:text-4xl text-3xl mb-4">
            {heading} <span className="text-sage">{highlight}</span> {subheading}
          </h2>
          {description && <p>{description}</p>}
        </div>

        {/* Bottom Content */}
        <div className="flex md:flex-row flex-col md:justify-between gap-4 mt-10">
          {/* Left Image */}
          <div className="md:w-[47%]">
            {leftImg && (
              <Image className="w-[80%] md:ml-auto" src={leftImg} alt={alt} />
            )}
          </div>

          {/* Right Text */}
          <div className="md:w-1/2 text-white">
            <h3 className="text-4xl poppins-semibold mb-3">
              {rightTitle} <span className="text-sage">{rightHighlight}</span>
            </h3>
            {rightDescription && <p className="mb-4">{rightDescription}</p>}
            <div className="flex items-center">
              <Link
                href={buttonHref}
                className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
              >
                {buttonLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookEditingSectionThree;
