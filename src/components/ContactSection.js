"use client";

import { Mail, Phone, PencilLine, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import ContactForm from "./ContactForm";

const ContactSection = ({
  title,
  highlightedText,
  description1,
  description2,
  buttons = [],
  formTitle = "Let's Talk About Your Book",
}) => {
  return (
    <section className="pt-12">
      <div className="global-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl poppins-semibold text-navy mb-4">
              {title.replace(highlightedText, "")}
              <br />
              <span className="text-sage">{highlightedText}</span>
            </h2>
            {description1 && (
              <p className="text-sm md:text-base text-gray-700 mb-4">
                {description1}
              </p>
            )}
            {description2 && (
              <p className="text-sm md:text-base text-gray-700 mb-6">
                {description2}
              </p>
            )}

            {buttons.length > 0 && (
              <div className="flex gap-4 flex-wrap">
                {buttons.map((btn, i) => (
                  <Link
                    key={i}
                    href={btn.href || "/contact-us"}
                    className={`${
                      btn.variant === "primary"
                        ? "bg-mustard text-navy"
                        : "bg-sage text-white"
                    } poppins-semibold py-3 px-6 rounded-full`}
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Form */}
          <div className="md:w-1/2 bg-mustard md:p-8 p-6 rounded-t-[40px] w-full">
            <h2 className="text-3xl poppins-semibold text-navy mb-6">
              {formTitle.split("About")[0]}
              <br />
              <span className="text-navy">
                About {formTitle.split("About")[1]}
              </span>
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
