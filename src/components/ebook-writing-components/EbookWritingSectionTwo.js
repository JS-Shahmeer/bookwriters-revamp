import React from "react";
import Icon1 from "../../../public/ebookwriting-page-assets/section-two/ser1.png";
import Icon2 from "../../../public/ebookwriting-page-assets/section-two/ser2.png";
import Icon3 from "../../../public/ebookwriting-page-assets/section-two/ser3.png";
import Icon4 from "../../../public/ebookwriting-page-assets/section-two/ser4.png";
import Icon5 from "../../../public/ebookwriting-page-assets/section-two/ser5.png";
import Icon6 from "../../../public/ebookwriting-page-assets/section-two/ser6.png";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const services = [
  {
    icon: Icon1,
    title: "Ebook Cover Design",
    description: (
      <>
        Our designers create{" "}
        <Link href="/ebook-cover-design"> custom covers </Link> that capture
        your ebook’s style and attract your target readers. A great cover can
        make your book stand out in crowded marketplaces.
      </>
    ),
  },
  {
    icon: Icon2,
    title: "Audiobook Narration",
    description: (
      <>
        Bring your ebook to life with our <Link href="/"> professional writers. </Link> Our audiobook
        production adds emotion and power to make your story unforgettable for
        listeners.
      </>
    ),
  },
  {
    icon: Icon3,
    title: "Publishing & Promotion",
    description:
      "We help with the publishing, and we also make sure that your ebook reaches the right audience. Our smart marketing strategies increase your book’s visibility and sales.",
  },
  {
    icon: Icon4,
    title: "Ebook Writing",
    description:
      "Do you have a story to share? Our ebook writers for hire listen with care and craft your message into a captivating and original ebook that sounds just like you.",
  },
  {
    icon: Icon5,
    title: "Editing & Proofreading",
    description:
      "We upgrade your manuscript with comprehensive editing and proofreading. Every detail matters to us when we are delivering quality ebook writing services in USA.",
  },
  {
    icon: Icon6,
    title: "Bestseller Preparation",
    description:
      "Want your ebook to reach bestseller status? We use verified strategies to increase exposure, attract readers, and help your book be a success out there.",
  },
];

const EbookWritingSectionTwo = () => {
  return (
    <section className="ebook-writing-section-two bg-cover bg-no-repeat py-8">
      <div className="global-container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3 className="text-lg poppins-medium text-sage mb-3">
            {accentLastWords("OUR SERVICES")}
          </h3>
          <h2 className="poppins-semibold md:text-4xl text-3xl text-navy mb-3">
            Complete Ebook <br />{" "}
            <span className="text-sage">Writing Support</span>
          </h2>
          <p className="text-navy">
            Get full support for your ebook, from idea development and writing
            to editing, formatting, and distribution. Our ebook writing services
            turn your concepts into reader-ready ebooks that influence people.
          </p>
        </div>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="info-ser relative z-[1] py-4 px-6 rounded-3xl transition w-full"
            >
              <span className="w-[65px] h-[65px] bg-navy flex rounded-full items-center justify-center shadow-[5px_-2px_0_0_#ffffff80] mb-[20px]">
                <Image
                  className="filter invert"
                  src={service.icon}
                  alt={service.title}
                />
              </span>
              <h3 className="poppins-semibold text-navy text-lg mb-2">
                {accentLastWords(service.title)}
              </h3>
              <p className="text-navy text-sm mb-2">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center md:justify-center gap-4 md:mt-8 mt-4">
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
      </div>
    </section>
  );
};

export default EbookWritingSectionTwo;
