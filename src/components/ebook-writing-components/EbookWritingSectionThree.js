import React from "react";
import Link from "next/link";
import RightBook from "../../../public/ebookwriting-page-assets/section-three/right-book.png";
import Image from "next/image";
import { accentLastWords } from "@/lib/text";

const EbookWritingSectionThree = () => {
  return (
    <section className="ebook-writing-section-three pb-8 md:mt-8 mt-4">
      <div className="ebook-writing-section-three-inner bg-cover bg-no-repeat p-10 rounded-xl w-6xl mx-auto flex md:flex-row md:items-center flex-col md:justify-between gap-4">
        <div className="md:w-[45%]">
          <h3 className="uppercase text-sage mb-3">
            {accentLastWords("Hire ebook writer in the USA")}
          </h3>
          <h2 className="poppins-semibold md:text-4xl text-3xl text-white mb-4">
            Put Your Ebook Publishing
            <span className="text-sage"> Fears to Rest </span>
          </h2>
          <p className="text-white mb-3">
            We understand how important it is to see your work reach real
            readers. Our ebook writing services go beyond writing. We are here
            to help you navigate the entire publishing process with ease, and
            you won’t have to worry about a single thing as we take care of it
            all.
          </p>
          <p className="text-white mb-4">
            From formatting to distribution and marketing, we make sure that
            your ebook stands out and gets noticed. When you hire ebook writer
            experts here, you gain a reliable team focused on your success.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/contact-us"
              className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
            >
              Get Started
            </Link>
            <Link
              href="tel:+11234567890"
              className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
            >
              (123) 456-7890
            </Link>
          </div>
        </div>
        <div className="md:w-[35%]">
          <Image
            className="w-[85%] rotate-book-animation"
            src={RightBook}
            alt="ebook writing services in usa"
          />
        </div>
      </div>
    </section>
  );
};

export default EbookWritingSectionThree;
