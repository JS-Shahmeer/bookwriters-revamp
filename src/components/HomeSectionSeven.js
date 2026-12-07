import Image from "next/image";
import React from "react";

import Img1 from "../../public/homepage-assets/section-seven/book1.webp";
import Img2 from "../../public/homepage-assets/section-seven/book2.webp";
import Img3 from "../../public/homepage-assets/section-seven/book3.webp";
import Img4 from "../../public/homepage-assets/section-seven/book4.webp";
import Img5 from "../../public/homepage-assets/section-seven/book5.webp";
import Img6 from "../../public/homepage-assets/section-seven/book6.webp";
import Img7 from "../../public/homepage-assets/section-seven/book7.webp";
import Img8 from "../../public/homepage-assets/section-seven/book8.webp";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const samples = [
  { img: Img1, title: "Fiction Sample", href: "/fiction-writing" },
  { img: Img2, title: "Memoir Sample", href: "/memoir-writing" },
  { img: Img3, title: "Business Book Sample", href: "/business-book-writing" },
  { img: Img4, title: "Children's Book Sample", href: "/children-book-writing" },
  { img: Img5, title: "Non-Fiction Sample", href: "/non-fiction-writing" },
  { img: Img6, title: "Autobiography Sample", href: "/autobiography-writing" },
  { img: Img7, title: "Self-Help Sample", href: "/self-help-writing" },
  { img: Img8, title: "Ghostwriting Sample", href: "/ghost-writing-services" },
];

const HomeSectionSeven = () => {
  return (
    <section className="home-section-seven bg-cover bg-no-repeat py-10">
      <div className="global-container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="poppins-semibold md:text-4xl text-3xl text-white">
            {accentLastWords("Check Out Our Work")}
          </h2>
          <p className="mt-4 text-base text-white">
            We’ve had the chance to work on some unforgettable books. Every book
            writing project is different and special to us. Here we present to
            you just a few of the many genres we have brought to life through
            devotion and creativity.
          </p>
        </div>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
          {samples.map((sample, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col"
            >
              <Image
                className="w-full"
                src={sample.img}
                alt={sample.title}
              />
              <div className="p-4 flex flex-col items-center gap-3">
                <h3 className="poppins-semibold text-navy text-base text-center">
                  {accentLastWords(sample.title)}
                </h3>
                <Link
                  href={sample.href}
                  className="bg-sage text-white poppins-medium text-sm px-5 py-2.5 rounded-full"
                >
                  View Sample
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSectionSeven;
