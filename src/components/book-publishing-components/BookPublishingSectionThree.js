import React from "react";
import { accentLastWords } from "@/lib/text";

const BookPublishingSectionThree = ({ heading, highlight, paragraph, steps }) => {
  return (
    <section className="book-publishing-section-three bg-cover bg-no-repeat py-10">
      <div className="global-container px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl poppins-semibold text-white">
          {heading} <span className="text-sage">{highlight}</span>
        </h2>
        <p className="mt-4 text-white max-w-3xl mx-auto">{paragraph}</p>

        {/* Steps */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-8 relative book-publishing-section-three-boxes-parent">
          {steps?.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="block md:text-6xl text-4xl font-extrabold text-gray-100 relative poppins-semibold">
                {step.number}
                <div className="hidden md:block absolute w-3 h-3 rounded-full top-1/2 left-1/2 transform -translate-1/2 bg-sage"></div>
              </span>
              <h3 className="mt-4 text-lg poppins-semibold text-white">
                {accentLastWords(step.title)}
              </h3>
              <p className="mt-2 text-sm text-white">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookPublishingSectionThree;
