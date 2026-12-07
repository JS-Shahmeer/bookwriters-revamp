"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from "react";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const TestimonialsSection = ({
  title = "Our Testimonials",
  highlightedText = "Testimonials",
  description,
  cta,
  testimonials = [],
}) => {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="testimonial-section relative z-[1] px-4 py-10">
      <div className="global-container">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="poppins-semibold md:text-4xl text-3xl text-white">
            {title.split(highlightedText)[0]}
            <span className="text-sage">{highlightedText}</span>
            {title.split(highlightedText)[1]}
          </h2>
          {description && (
            <p className="mt-4 text-base text-white">{description}</p>
          )}
        </div>

        <div className="flex gap-4 flex-col lg:flex-row items-start">
          {/* Left CTA Box */}
          {cta && (
            <div className="bg-mustard rounded-lg p-6 w-full lg:w-1/4 min-h-[300px] flex flex-col justify-between shadow-md">
              <div>
                <h2 className="text-navy poppins-bold text-xl lg:text-2xl leading-tight">
                  {accentLastWords(cta.title)}
                </h2>
                <p className="mt-4 text-navy text-sm leading-relaxed">
                  {cta.text}
                </p>
              </div>
              {cta.button && (
                <Link
                  href="/contact-us"
                  className="mt-6 bg-navy text-center text-white text-sm poppins-semibold px-5 py-3 rounded-md hover:bg-opacity-90 transition"
                >
                  {cta.button.label}
                </Link>
              )}
            </div>
          )}

          {/* Testimonials Slider */}
          <div className="w-full lg:w-3/4">
            <Slider ref={sliderRef} {...settings}>
              {testimonials.map((item, index) => (
                <div key={index} className="px-2">
                  <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col justify-between min-h-[300px]">
                    <div>
                      {item.location && (
                        <h3 className="poppins-bold text-sm text-navy">
                          {accentLastWords(item.location)}
                        </h3>
                      )}
                      <div className="text-yellow-500 mt-1 mb-4">
                        {"★".repeat(item.stars)}
                      </div>
                      <p className="text-sm text-navy leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                    <p className="text-sm poppins-semibold mt-4 text-navy">
                      {item.author}
                    </p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
