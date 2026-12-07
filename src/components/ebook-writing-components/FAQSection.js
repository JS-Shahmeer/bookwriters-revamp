"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import Img1 from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";

const faqData = [
  {
    question: "How long does it usually take to write an ebook?",
    answer:
      "The timeline depends on the length and complexity of your project, but most of our ebooks are completed within 3 to 6 weeks.",
  },
  {
    question: "Can I hire an ebook writer if I only have an idea, not a draft?",
    answer:
      "Yes, our writers will help you develop your idea into a full ebook, even if you don’t have a draft ready. Let us do the magic with your thoughts.",
  },
  {
    question: "Will the ebook sound like me?",
    answer:
      "Yes, we work closely with you to capture your voice and style and to ensure the final ebook feels authentic.",
  },
  {
    question: "Do you help with ebook publishing as well?",
    answer:
      "Yes, we guide you through formatting, publishing platforms, and promotion to get your ebook in front of readers.",
  },
  {
    question: "Are revisions included if I want changes?",
    answer:
      "Definitely. We want you to be fully satisfied, so revisions are an important part of our process.",
  },
  {
    question: "What types of ebooks can you write?",
    answer:
      "We write a wide range, including business guides, self-help, memoirs, fiction, and more. You name it, and we are ready to work on that.",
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
            FAQ’s About Our{" "}
            <span className="text-sage"> Ebook Writing Services!</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We know you may have questions before starting your ebook journey.
            Here are some of the most common queries we hear about our ebook
            writing experts. If you don’t see your question here, then feel free
            to reach out. We’re happy to help!
          </p>

          {/* IMAGES */}
          <div className="flex space-x-4">
            <div className="">
              <Image
                src={Img1}
                alt="ebook writing services usa"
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
