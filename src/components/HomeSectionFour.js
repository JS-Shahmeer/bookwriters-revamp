import Image from "next/image";
import Link from "next/link";
import React from "react";

import SectionImg from "../../public/homepage-assets/section-four/section-four-right.webp";
import { Check } from "lucide-react";

const HomeSectionFour = () => {
  return (
    <section className="py-10 home-section-four relative">
      <div className="global-container">
        <div className="flex md:flex-row flex-col">
          <div className="md:w-1/2">
            <h2 className="text-navy md:text-4xl text-3xl poppins-semibold">
              Your Creative Writing Partner{" "}
              <span className="text-sage"> Book Writing Near Me</span>
            </h2>
            <ul className="space-y-2 my-4">
              <li className="flex items-start gap-2">
                <Check className="text-sage w-5 h-5 mt-1" />
                <span className="text-navy poppins-semibold">100% satisfaction rate</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="text-sage w-5 h-5 mt-1" />
                <span className="text-navy poppins-semibold">250+ authors served</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="text-sage w-5 h-5 mt-1" />
                <span className="text-navy poppins-semibold">Affordable packages designed</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="text-sage w-5 h-5 mt-1" />
                <span className="text-navy poppins-semibold">100% ROI-focused writing</span>
              </li>
            </ul>
            <p className="text-[#696969] mt-3">
              Imagine working with someone who gets your idea. That’s how we
              start at Nexell Book Writing. Your vision will get a chance to
              breathe during the first call. We are your co-author, your
              sounding board, and your creative motivator, whether you want to
              jump into a fictional world or explain a life story filled with
              emotions. Our creative writers have written books for hundreds of
              American clients, from scribbling in a notebook to an ebook ready
              to make its way into the digital world.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Link
                className="px-10 py-3 bg-sage text-white block w-max rounded-full poppins-medium"
                href="/contact-us"
              >
                Get Started
              </Link>
              <a
                href="tel:+11234567890"
                className="px-10 py-3 bg-mustard text-navy block w-max rounded-full poppins-medium"
              >
                Call Us
              </a>
            </div>
          </div>
          <div className="md:w-1/2">
            <Image
              src={SectionImg}
              alt="book writer near me"
              className="md:hidden block md:w-[70%] mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionFour;
