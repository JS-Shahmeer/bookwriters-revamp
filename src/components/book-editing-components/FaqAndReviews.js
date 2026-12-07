"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import FeatherImg from "../../../public/bookediting-page-assets/faq-and-review-section/feather-img.png";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const FaqAndReviews = ({ faqs, reviews }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  const settings = {
    dots: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    speed: 600,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="pt-4 pb-6">
      <div className="flex md:flex-row flex-col md:justify-between md:gap-0 gap-6">
        {/* FAQ Section */}
        <div className="md:w-[60%] bg-white pt-10 pb-8 md:pl-16 pl-10 md:pr-8 pr-10">
          <h3 className="uppercase tracking-wide text-sage">{accentLastWords("FAQs")}</h3>
          <h2 className="text-3xl md:text-4xl poppins-semibold mt-2 text-navy">
            The Answers to <br />
            <span className="text-sage"> Your Questions! </span>
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center py-2.5 text-base poppins-medium text-left cursor-pointer text-navy"
                >
                  {faq.question}
                  <span className="text-xl text-sage">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                {openIndex === index && (
                  <p className="pb-4 text-navy text-sm">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Client Reviews */}
        <div className="md:w-[40%] bg-[#f3d19a73] pt-10 pb-8 md:pr-16 pr-10 md:pl-8 pl-10 relative">
          <Image
            className="absolute w-1/2 z-[1] top-1/2 left-1/2 transform -translate-1/2 opacity-10"
            src={FeatherImg}
            alt=""
          />
          <div className="flex flex-col justify-start relative z-[2]">
            <h2 className="text-3xl md:text-4xl poppins-semibold text-center text-navy">
              {accentLastWords("What Our Clients Say")}
            </h2>
            <div className="mt-6">
              <Slider {...settings}>
                {reviews.map((review, i) => (
                  <div key={i}>
                    <div className="text-center px-4 flex flex-col justify-between h-full">
                      <p className="text-lg italic text-navy leading-relaxed">
                        “{review.text}”
                      </p>
                      <h4 className="mt-4 poppins-semibold text-navy">
                        {accentLastWords(review.author)}
                      </h4>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqAndReviews;
