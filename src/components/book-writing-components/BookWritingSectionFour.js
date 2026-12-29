import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const BookWritingSectionFour = ({
  title,
  description,
  middleImage,
  features = [],
}) => {
  // Split features into two columns for left & right
  const leftFeatures = features.slice(0, Math.ceil(features.length / 2));
  const rightFeatures = features.slice(Math.ceil(features.length / 2));

  return (
    <section className="book-writing-section-four bg-[#272a46] relative md:py-12 py-6">
      <div className="global-container">
        {/* Section heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="poppins-semibold md:text-4xl text-3xl text-white">
            {accentLastWords(title)}
          </h2>
          {description && (
            <p className="mt-4 text-base text-white">{description}</p>
          )}
        </div>

        {/* Features + middle image */}
        <div className="flex md:flex-row flex-col gap-4">
          {/* Left side features */}
          <div className="md:w-1/4 flex flex-col md:gap-8 gap-4">
            {leftFeatures.map((feature, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Image
                  className="w-[38px] h-[38px] object-contain"
                  src={feature.icon}
                  alt={feature.title}
                />
                <h3 className="text-xl text-sage poppins-semibold leading-tight">
                  {accentLastWords(feature.title)}
                </h3>
                <p className="text-white">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Middle image */}
          <div className="md:w-1/2">
            {middleImage && (
              <Image
                className="w-[75%] mx-auto"
                src={middleImage}
                alt="fiction ghostwriter"
              />
            )}
          </div>

          {/* Right side features */}
          <div className="md:w-1/4 flex flex-col md:gap-8 gap-4">
            {rightFeatures.map((feature, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Image
                  className="w-[38px] h-[38px] object-contain"
                  src={feature.icon}
                  alt={feature.title}
                />
                <h3 className="text-xl text-sage poppins-semibold leading-tight">
                  {accentLastWords(feature.title)}
                </h3>
                <p className="text-white">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookWritingSectionFour;