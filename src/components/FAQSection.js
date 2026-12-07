'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { accentLastWords } from '@/lib/text';

const FAQSection = ({ title, faqs = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="py-10">
      <div className="global-container text-center">
        {/* Section Title */}
        {title && (
          <h2 className="md:text-4xl text-3xl poppins-semibold text-navy mb-12">
            {accentLastWords(title)}
          </h2>
        )}

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-4 text-left">
          {faqs.map((item, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className="border border-[#d2e3da] rounded-xl transition-all duration-300 p-4 cursor-pointer h-max"
            >
              <button className="w-full flex items-center justify-between cursor-pointer">
                <span className="poppins-medium text-navy text-left">
                  {item.question}
                </span>
                <span className="text-sage">
                  {activeIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>

              {/* Answer */}
              <div
                className={`transition-all duration-300 mt-2 ${
                  activeIndex === index
                    ? 'opacity-100 max-h-screen'
                    : 'opacity-0 max-h-0 overflow-hidden'
                }`}
              >
                <p className="text-sm text-gray-600">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
