import Link from "next/link";
import React from "react";

const BookEditingSectionTwo = ({
  title,
  highlight,
  subtitle,
  paragraphs = [],
  buttons = [],
}) => {
  return (
    <section className="book-editing-section-two py-16 bg-white relative z-[3]">
      <div className="global-container text-center">
        {/* Heading */}
        <h2 className="poppins-semibold md:text-5xl text-3xl text-navy mb-4 leading-tight">
          {title}{" "}
          {highlight && <span className="text-sage">{highlight}</span>}{" "}
          {subtitle && (
            <>
              {subtitle} <br className="md:block hidden" />
            </>
          )}
        </h2>

        {/* Paragraphs */}
        {paragraphs.map((text, idx) => (
          <p
            key={idx}
            className={`text-navy ${
              idx === paragraphs.length - 1 ? "mb-4" : "mb-2"
            }`}
          >
            {text}
          </p>
        ))}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {buttons.map((btn, idx) => (
            <Link
              key={idx}
              href={btn.href || "/contact-us"}
              className={`${btn.className} px-6 py-3 rounded-full transition poppins-medium`}
            >
              {btn.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookEditingSectionTwo;
