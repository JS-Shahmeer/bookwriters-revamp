import React from "react";
import LeftImg from "../../../public/ghostwriting-page-assets/section-one/section-one-left-img.jpg";
import RightImg from "../../../public/ghostwriting-page-assets/section-one/section-one-right-img.webp";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const GhostWritingSectionOne = () => {
  return (
    <section className="ghost-writing-section-one py-10">
      <div className="global-container">
        <div className="flex md:flex-row md:items-center flex-col gap-10">
          <div className="md:w-1/2">
            <h3 className="poppins-medium text-sage mb-3 text-lg">
              {accentLastWords("Book Writer Me")}
            </h3>
            <h2 className="text-navy mb-5 md:text-4xl text-3xl poppins-semibold">
              {accentLastWords("Make Your Dream of Becoming an Author a Reality")}
            </h2>
            <Image src={LeftImg} alt="ghostwriters for hire" />
            <p className="text-navy mt-5 mb-3">
              We know that <Link href="/ebook-writing-services"> writing a book </Link>{" "}
              is a real challenge, but that doesn’t mean that you cannot share
              your vision and stories. Our ghost writing services are
              personalized to help you express your story authentically, whether
              you have an outline or just a spark of an idea. Our creative and
              dedicated team will handle everything from drafting <Link href="/book-editing"> to editing, </Link> so
              that you can concentrate on sharing your message with the world.
            </p>
            <p className="text-navy mb-4">
              <Link href="/"> At Inkspire, </Link> what you need to know about us
              is that we don’t just stop at writing. We are a whole package, and
              we will provide you with guidance through the{" "}
              <Link href="/book-publishing"> publishing process </Link> and{" "}
              <Link href="/book-marketing"> marketing strategies </Link>
              to make sure that your book reaches the right audience. Let us be
              your partner in turning your passion into a published work that
              makes headlines.
            </p>
            <div className="flex gap-4">
              <Link
                href="/contact-us"
                className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
              >
                Get Started
              </Link>
              <Link
                href=""
                className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
              >
                Chat With Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex items-center justify-center">
            <Image
              className="w-full md:w-[70%]"
              src={RightImg}
              alt="ghostwriting services usa"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GhostWritingSectionOne;
