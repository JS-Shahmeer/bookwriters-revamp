import Link from "next/link";
import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const BookWritingSectionTwo = ({
  leftTagline,
  leftTitle,
  leftDescription,
  leftDescription2,
  buttons = [],
  rightTagline,
  rightTitle,
  rightPara,
  steps = [],
  tickIcon,
}) => {
  return (
    <section className="book-writing-section-two md:py-20 py-6 flex items-center bg-cover bg-no-repeat">
      <div className="global-container">
        <div className="flex flex-col md:justify-between md:flex-row md:items-center">
          {/* Left Side */}
          <div className="md:w-1/2 flex flex-col gap-2">
            {leftTagline && (
              <h3 className="text-mustard text-lg poppins-medium uppercase">
                {accentLastWords(leftTagline)}
              </h3>
            )}
            <h2 className="text-white md:text-4xl text-3xl poppins-semibold">
              {accentLastWords(leftTitle)}
            </h2>
            {leftDescription && (
              <p className="text-white mt-3 mb-1">{leftDescription}</p>
            )}
            {leftDescription2 && (
              <p className="text-white mb-3">{leftDescription2}</p>
            )}

            {buttons.length > 0 && (
              <div className="flex gap-4 flex-wrap">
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
          </div>

          {/* Right Side */}
          <div className="md:w-[45%] relative overflow-hidden md:pl-8 md:py-8 py-6 z-[2] rounded-l md:mt-0 mt-4 pl-4">
            <span className="book-writing-section-two-right-effect w-48 h-48 rounded-full absolute top-0 transform translate-y-1/2 -left-24 z-[1]"></span>

            {rightTagline && (
              <h3 className="text-white text-lg poppins-medium uppercase hidden">
                {accentLastWords(rightTagline)}
              </h3>
            )}
            <h2 className="text-white md:text-4xl text-3xl poppins-semibold mt-1">
              {accentLastWords(rightTitle)}
            </h2>
            <p className="text-base text-white mt-2.5 poppins-regular">{rightPara}</p>

            <ul className="mt-4 text-white poppins-semibold flex flex-col gap-3">
              {steps.map((step, i) => (
                <li key={i} className="flex items-center gap-2">
                  {tickIcon && <Image src={tickIcon} alt="" />}
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookWritingSectionTwo;
