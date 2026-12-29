import React from "react";

import Img1 from "../../public/homepage-assets/section-six/icon1.png";
import Img2 from "../../public/homepage-assets/section-six/icon2.png";
import Img3 from "../../public/homepage-assets/section-six/icon3.png";
import Img4 from "../../public/homepage-assets/section-six/icon4.png";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const services = [
  {
    icon: Img1,
    title: "Book Writing",
    description:
      "Fiction, memoir, business books, and more, written from scratch in your voice by our creative team.",
    href: "/fiction-writing",
  },
  {
    icon: Img2,
    title: "Ghostwriting",
    description:
      "Share your idea, outline, or voice notes and let our ghostwriters turn it into a finished manuscript.",
    href: "/ghost-writing-services",
  },
  {
    icon: Img3,
    title: "Editing & Proofreading",
    description:
      "Structural edits, line edits, and proofreading that polish your manuscript until it reads flawlessly.",
    href: "/book-editing",
  },
  {
    icon: Img4,
    title: "Publishing & Marketing",
    description:
      "Formatting, cover design, distribution, and marketing strategies that turn your book into a bestseller.",
    href: "/book-publishing",
  },
];

const HomeSectionSix = () => {
  return (
    <section className="home-section-six bg-cover bg-no-repeat py-12">
      <div className="global-container">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3 className="poppins-medium uppercase text-sage mb-2">
            {accentLastWords("Get Your Ideas Thoughtfully Written")}
          </h3>
          <h2 className="poppins-semibold md:text-4xl text-3xl text-navy">
            {accentLastWords("Our Extensive Offerings")}
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="rounded-3xl border-2 border-[#f2cc8f] hover:border-sage bg-[#0000001f] transition-all backdrop-blur-xs"
            >
              <div className="px-4 py-6 mx-auto text-center flex flex-col items-center">
                <Image
                  className="w-[60px] h-[60px] object-contain"
                  src={service.icon}
                  alt={service.title}
                />
                <h3 className="poppins-semibold text-navy text-xl mt-1 mb-3">
                  {accentLastWords(service.title)}
                </h3>
                <p className="text-navy text-sm">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Button */}
        <Link
          className="px-10 py-3 bg-sage text-white block w-max mx-auto mt-8 rounded-full poppins-medium"
          href="/contact-us"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
};

export default HomeSectionSix;
