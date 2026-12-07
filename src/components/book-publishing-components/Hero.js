import React from "react";
import Link from "next/link";
import { Mail, Phone, PencilLine, User } from "lucide-react";
import ContactForm from "../ContactForm";
import { accentLastWords } from "@/lib/text";

const Hero = ({
  sectionClass,
  subtitle,
  title,
  highlight,
  listItems = [],
  primaryBtnText,
  primaryBtnLink = "#",
  secondaryBtnText,
  secondaryBtnLink = "#",
  formTitle,
  formHighlight,
}) => {
  return (
    <section className={sectionClass}>
      <div className="global-container">
        <div className="flex md:flex-row flex-col md:gap-2 gap-6 md:items-center justify-between">
          {/* Left Content */}
          <div className="md:w-1/2 md:pl-10 text-sage">
            {subtitle && (
              <h2 className="poppins-medium uppercase text-lg mb-3 text-white">
                {accentLastWords(subtitle)}
              </h2>
            )}
            <h1 className="poppins-bold md:text-5xl text-3xl mb-3">
              {title} <span className="text-white">{highlight}</span>
            </h1>
            {listItems.length > 0 && (
              <ul className="mb-4 flex flex-col gap-2">
                {listItems.map((item, index) => (
                  <li key={index} className="list-disc ml-2 text-white">
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {primaryBtnText && (
                <Link
                  href={primaryBtnLink}
                  className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
                >
                  {primaryBtnText}
                </Link>
              )}
              {secondaryBtnText && (
                <Link
                  href={secondaryBtnLink}
                  className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
                >
                  {secondaryBtnText}
                </Link>
              )}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="md:w-[40%] bg-[#f2cc8fee] backdrop-blur-md md:p-8 p-6 rounded-[40px] w-full">
            <h3 className="text-3xl poppins-semibold text-white mb-6">
              {formTitle} <br />
              <span className="text-navy">{formHighlight}</span>
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
