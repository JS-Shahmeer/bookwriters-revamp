import React from "react";
import LeftImg from "../../../public/ebookwriting-page-assets/section-one/3.webp";
import Image from "next/image";
import Link from "next/link";
import { CircleCheckBig } from "lucide-react";
import { accentLastWords } from "@/lib/text";

const EbookWritingSectionOne = () => {
  return (
    <section className="ebook-writing-section-one py-4 bg-cover bg-no-repeat">
      <div className="global-container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3 className="mt-4 text-lg poppins-medium text-sage mb-3">
            {accentLastWords("Become a Bestselling Author")}
          </h3>
          <h2 className="poppins-semibold md:text-4xl text-3xl text-navy">
            <span className="text-sage"> Ebook Writing Services USA </span>
            That Make a Difference
          </h2>
        </div>
        <div className="flex md:flex-row flex-col md:justify-between md:gap-2 gap-4">
          <div className="md:w-[45%]">
            <Image
              className="w-full"
              src={LeftImg}
              alt="ebook writing services"
            />
          </div>
          <div className="md:w-[50%]">
            <p className="text-navy md:mb-6 mb-3">
              We provide professional and creative ebook writers personalized to
              your needs. Our full range of solutions includes writing, editing,
              formatting, marketing, and{" "}
              <Link href="/ebook-marketing"> digital distribution, </Link> which is handled by
              our skilled team, whether you’re a first-time author or looking to
              <Link href="/book-publishing"> publish your </Link> next ebook.
            </p>
            <p className="text-navy mb-5">
              We support you at every step from the initial idea to the finished
              ebook. Our straightforward platform and friendly guidance make
              ebook creation simple and enjoyable. Share your story with
              confidence, and let us craft your ideas into a high-quality ebook
              that stands out.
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
                className="bg-navy text-white px-6 py-3 rounded-full transition poppins-medium"
              >
                (123) 456-7890
              </Link>
            </div>
            <ul className="flex flex-wrap gap-4 text-navy poppins-medium md:mt-8 mt-4">
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Fiction
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Informative
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Action &amp; Adventure
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Non-Fiction
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Autobiography
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Western
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Biography
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Memoirs
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheckBig className="text-sage" /> Anthology
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EbookWritingSectionOne;
