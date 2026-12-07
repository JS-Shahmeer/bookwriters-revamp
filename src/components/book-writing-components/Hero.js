import React from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = ({
  title,
  highlightedText,
  description,
  primaryButton,
  secondaryButton,
  badges = [],
  heroImage,
  className = "",
}) => {
  return (
    <section
      className={`fiction-hero-section bg-cover bg-no-repeat ${className}`}
    >
      <div className="fiction-hero-section-overlay flex items-center min-h-screen pt-24 md:pb-0 pb-10">
        <div className="global-container">
          <div className="flex md:flex-row flex-col md:items-center items-start md:justify-between">
            {/* Left Content */}
            <div className="md:w-1/2 flex flex-col gap-3 text-white">
              <h1 className="md:text-4xl text-3xl poppins-bold">
                {title}{" "}
                <span className="text-[#f0c580]">{highlightedText}</span>
              </h1>
              <p className="text-sm">{description}</p>

              {/* Buttons */}
              <div className="flex items-center gap-3">
                {primaryButton && (
                  <Link
                    href="/contact-us"
                    className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium md:text-base text-sm"
                  >
                    {primaryButton.label}
                  </Link>
                )}
                {secondaryButton && (
                  <Link
                    href={secondaryButton.href}
                    className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium md:text-base text-sm"
                  >
                    {secondaryButton.label}
                  </Link>
                )}
              </div>

              {/* Badges / Awards */}
              {badges.length > 0 && (
                <div className="flex items-center md:gap-10 gap-2">
                  {badges.map((badge, index) => (
                    <Image
                      key={index}
                      src={badge.src}
                      alt={badge.alt || `badge-${index}`}
                      className="md:w-[80px] md:h-[80px] w-[70px] h-[70px] object-contain"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Image */}
            <div className="md:w-1/3 md:mt-0 mt-4">
              {heroImage && (
                <Image className="w-full" src={heroImage} alt="fiction book writing" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
