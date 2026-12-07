import Image from "next/image";
import Link from "next/link";
import React from "react";

import CtaRightImg from "../../public/homepage-assets/cta-section/cta-right.png";

const HomeCtaSection = () => {
  return (
    <section className="home-cta relative bg-cover bg-no-repeat py-10">
      <div className="global-container flex md:items-center md:flex-row flex-col justify-between">
        <div className="info-cta">
          <h2 className="md:text-4xl text-3xl text-white poppins-semibold">
            Thinking,  <br />
            <span className="text-mustard"> "Should I Hire a Writer for a Book?"</span>
          </h2>
          <p className="text-white mt-3 text-xl">
            This question has started some of the best partnerships we have had. <br />
            Your story deserves to be told, and we would love to help you tell it.
          </p>
          <Link
            className="px-6 py-2.5 text-white bg-sage rounded-full block text-center w-max mt-4"
            href="/contact-us"
          >
            Get Started
          </Link>
        </div>
        {/* <div className="info-right flex flex-col items-center">
          <Image
            className=""
            src={CtaRightImg}
            alt=""
          />
        </div> */}
      </div>
    </section>
  );
};

export default HomeCtaSection;
