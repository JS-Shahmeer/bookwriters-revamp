import Image from "next/image";
import Link from "next/link";
import React from "react";
import SectionRightShape from "../../public/homepage-assets/section-five/section-five-right-bg-shape.png";

import SectionImg from "../../public/homepage-assets/section-five/section-five-right.webp";
import { accentLastWords } from "@/lib/text";

const HomeSectionFive = () => {
  return (
    <section className="py-10 home-section-five relative">
      <Image
        style={{ transform: "scaleX(-1)" }}
        className="absolute w-[50%] opacity-20 bottom-0 right-0 z-[1]"
        src={SectionRightShape}
        alt="hire a writer for a book"
      />
      <div className="global-container relative z-[2]">
        <div className="flex md:items-center md:flex-row flex-col">
          <div className="md:w-1/2">
            <h2 className="text-navy md:text-4xl text-3xl poppins-semibold">
              <span className="text-sage">Book Writing Agency USA </span> that
              Authors Count On
            </h2>
            <h3 className="text-sage text-xl poppins-semibold mt-2">
              {accentLastWords(
                "Our writers work closely with you to write chapters that stay true to your voice."
              )}
            </h3>
            <p className="text-[#696969] mt-3 text-sm">
              We take pride in being the book-writing company in USA where
              clients are never stressed over what’s next. We will always keep
              you in the loop, and when you see the final result, it won’t feel
              like our service. It will feel like a book that’s yours and
              belongs to you exactly the way it should. Let us be your
              storytellers as your vision becomes a reality.
            </p>
            <p className="text-[#696969] mt-3 text-sm">
              It’s not just about writing, and we understood that long ago. Our
              method involves smart publishing, strategic marketing, and a
              perfect presentation that your readers would want to pick up. We
              are here to open doors to endless creativity.
            </p>
            <Link
              className="px-10 py-3 bg-sage text-white block w-max mt-4 rounded-full poppins-medium"
              href="/contact-us"
            >
              Get Started
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center md:mt-0 mt-4">
            <Image
              className="w-[70%] mx-auto drop-shadow-[3px_8px_8px_black]"
              src={SectionImg}
              alt="book writing"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionFive;
