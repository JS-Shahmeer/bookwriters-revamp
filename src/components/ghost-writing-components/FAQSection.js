"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import Img1 from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";

const faqData = [
  {
    question: "What exactly do your ghostwriting services cover?",
    answer:
      "We offer everything from initial brainstorming to final edits to make sure that your book is well-crafted and ready to publish.",
  },
  {
    question: "How involved will I be during the writing process?",
    answer:
      "You can be as involved as you wish, from sharing basic ideas to reviewing chapters and giving feedback throughout. We always keep our clients in the loop.",
  },
  {
    question: "Why choose Inkspire Ghostwriting for your project?",
    answer:
      "We deliver professional ghostwriting services USA with dedication to your voice and vision to make sure your story succeeds.",
  },
  {
    question: "What are your pricing options?",
    answer:
      "Our prices depend on the scope of the project, but we always aim to keep services affordable and transparent. Contact us for a personalized quote.",
  },
  {
    question: "Are revisions included after the manuscript is completed?",
    answer:
      "Yes, we provide revisions so that you can make sure the final book reflects exactly what you want.",
  },
  {
    question: "Do you offer publishing help?",
    answer:
      "Absolutely. We assist with formatting, distribution, and guidance to get your book published without any problems.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="ghost-writing-faq-section bg-cover bg-no-repeat py-10">
      <div className="global-container grid md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE CONTENT */}
        <div>
          <p className="text-sage poppins-semibold text-sm mb-2">FAQ</p>
          <h2 className="text-4xl md:text-5xl poppins-bold font-bold text-navy leading-tight mb-4">
            Frequently <br /> Asked <span className="text-sage">Question!</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We have put together some of the most common questions we hear from
            new clients. These answers should help clear things up, whether
            you’re curious about how the process works, what to expect, or how
            involved you’ll be. If you don’t see your question here, just reach
            out to us without hesitation.
          </p>

          {/* IMAGES */}
          <div className="flex space-x-4">
            <div className="">
              <Image
                src={Img1}
                alt="Sample 1"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FAQ ACCORDION */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="cursor-pointer w-full flex gap-2 justify-between items-center px-5 py-4 text-left md:text-lg text-base font-medium text-navy transition"
              >
                {item.question}
                <span className="text-gray-600">
                  {activeIndex === index ? (
                    <Minus size={20} />
                  ) : (
                    <Plus size={20} />
                  )}
                </span>
              </button>
              {activeIndex === index && (
                <div className="px-5 pb-4 text-gray-600 md:text-sm text-[13px]">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
