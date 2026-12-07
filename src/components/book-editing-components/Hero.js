import React from "react";
import { Mail, Phone, PencilLine, User } from "lucide-react";
import ContactForm from "../ContactForm";
import { accentLastWords } from "@/lib/text";

const Hero = ({
  sectionClass,
  tagline,
  heading,
  highlight,
  subheading,
  description,
  formTitle,
  formSubtitle,
}) => {
  return (
    <section
      style={{
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      className={sectionClass}
    >
      <div className="global-container">
        <div className="flex md:flex-row flex-col md:gap-2 gap-6 md:items-center justify-between">
          {/* Left Side - Text */}
          <div className="md:w-1/2 text-white">
            {tagline && (
              <h2 className="poppins-medium uppercase text-lg mb-3 text-sage">
                {accentLastWords(tagline)}
              </h2>
            )}
            <h1 className="poppins-bold md:text-5xl text-3xl mb-3">
              {heading} <br />
              <span className="text-sage">{highlight}</span>{" "}
              {subheading}
            </h1>
            {description && <p>{description}</p>}
          </div>

          {/* Right Side - Form */}
          <div className="md:w-[40%] bg-[#ffc56752] backdrop-blur-md md:p-8 p-6 rounded-[40px] w-full">
            <h2 className="text-3xl poppins-semibold text-mustard mb-6">
              {formTitle} <br />
              <span className="text-white">{formSubtitle}</span>
            </h2>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
