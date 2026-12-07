"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";

const FAQSection = ({ 
  tag, 
  title, 
  highlight, 
  description, 
  image, 
  faqData = [] 
}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="ghost-writing-faq-section bg-cover bg-no-repeat py-10">
      <div className="global-container grid md:grid-cols-2 gap-10 items-start">
        
        {/* LEFT SIDE CONTENT */}
        <div>
          {tag && (
            <p className="text-sage poppins-semibold text-sm mb-2">{tag}</p>
          )}

          <h2 className="text-4xl md:text-5xl poppins-bold font-bold text-navy leading-tight mb-4">
            {title} <br />
            <span className="text-sage">{highlight}</span>
          </h2>

          {description && (
            <p className="text-gray-600 mb-6">{description}</p>
          )}

          {image && (
            <div className="flex space-x-4">
              <Image
                src={image}
                alt="FAQ Illustration"
                className="w-1/2 h-full object-cover"
              />
            </div>
          )}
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
