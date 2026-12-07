import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { accentLastWords } from "@/lib/text";

const BookEditingSectionFour = ({
  tagline,
  heading,
  highlight,
  description,
  listItems = [],
  bottomText,
  rightImg,
  alttag,
}) => {
  return (
    <section className="py-10">
      <div className="global-container">
        <div className="flex md:flex-row flex-col md:items-center md:justify-between gap-4">
          {/* Left Content */}
          <div className="md:w-1/2 text-navy">
            {tagline && (
              <h3 className="text-xl text-sage mb-3">{accentLastWords(tagline)}</h3>
            )}
            <h2 className="text-4xl poppins-semibold mb-3">
              {heading} <span className="text-sage">{highlight}</span>
            </h2>

            {description && <p className="mb-4">{description}</p>}

            {/* Dynamic List */}
            {listItems.length > 0 && (
              <ul className="space-y-2 mb-4">
                {listItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="text-sage w-5 h-5 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {bottomText && <p>{bottomText}</p>}
          </div>

          {/* Right Image */}
          <div className="md:w-[47%]">
            {rightImg && (
              <Image className="w-full" src={rightImg} alt={alttag} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookEditingSectionFour;
