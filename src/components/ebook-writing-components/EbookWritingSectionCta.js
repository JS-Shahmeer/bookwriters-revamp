import Image from "next/image";
import Link from "next/link";
import React from "react";

const EbookWritingSectionCta = () => {
  return (
    <section className="ebook-writing-cta relative bg-cover bg-no-repeat py-10">
      <div className="global-container flex md:items-center md:flex-row flex-col justify-between">
        <div className="info-cta">
          <h2 className="md:text-4xl text-3xl text-white poppins-semibold">
            Your Path to Becoming a <br />
            <span className="text-mustard"> Bestseller Starts Here</span>
          </h2>
          <p className="text-white mt-3 text-xl">
            Every great ebook begins with a clear <br />
            message and careful writing.
          </p>
          <Link
            className="px-6 py-2.5 text-white bg-sage rounded-full block text-center w-max mt-4"
            href="/contact-us"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EbookWritingSectionCta;
