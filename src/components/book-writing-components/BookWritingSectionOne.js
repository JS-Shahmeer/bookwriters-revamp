import React from "react";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const BookWritingSectionOne = ({ 
  title, 
  subtitle, 
  description, 
  image, 
  alt="fiction writing services usa",
  reverse = false // optional prop if you want image left, text right sometimes
}) => {
  return (
    <section className="book-writing-section-one md:py-8 py-6 flex items-center bg-cover bg-no-repeat">
      <div className="global-container">
        <div 
          className={`flex flex-col md:justify-between md:flex-row md:items-center ${
            reverse ? "md:flex-row-reverse" : ""
          }`}
        >
          <div className="md:w-1/2 flex flex-col gap-2">
            <h2 className="text-navy poppins-semibold md:text-4xl text-3xl">
              {accentLastWords(title)}
            </h2>
            <h3 className="text-sage poppins-semibold text-xl">
              {accentLastWords(subtitle)}
            </h3>
            <p className="text-navy">
              {description}
            </p>
          </div>

          <div className="md:w-1/3 md:mt-0 mt-3">
            <Image className="w-full" src={image} alt={alt} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookWritingSectionOne;
