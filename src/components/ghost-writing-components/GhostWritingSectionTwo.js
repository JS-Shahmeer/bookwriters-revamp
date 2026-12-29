import React from "react";
import Imgone from "../../../public/ghostwriting-page-assets/section-two/section-two-img-one.webp";
import Imgtwo from "../../../public/ghostwriting-page-assets/section-two/section-two-img-two.webp";
import Imgthree from "../../../public/ghostwriting-page-assets/section-two/section-two-img-three.webp";
import Imgfour from "../../../public/ghostwriting-page-assets/section-two/section-two-img-four.webp";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";

const GhostWritingSectionTwo = () => {
  return (
    <section className="ghost-writing-section-two py-10">
      <div className="global-container">
        {/* 1st Row */}
        <div className="flex md:flex-row md:items-center flex-col md:justify-between">
          <div className="md:w-[40%]">
            <div className="flex gap-3 text-navy">
              <span className="poppins-bold text-xl text-coral">01</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl poppins-semibold text-sage">
                  {accentLastWords("Professional")}
                </h3>
                <h2 className="text-3xl poppins-semibold">
                  {accentLastWords("Ghost writing services")}
                </h2>
                <p className="text-sm">
                  Our experienced writers have collaborated with professionals
                  from diverse backgrounds, including academics, entrepreneurs,
                  creatives, and more. We take time to understand your voice and
                  story before writing. We treat every project with personalized
                  care and attention to make sure that the final product feels
                  true to you.
                </p>
              </div>
            </div>
          </div>
          <div className="md:w-[40%]">
            <Image src={Imgone} alt="ghost writing services" />
          </div>
        </div>

        {/* 2nd Row */}
        <div className="md:mt-6 mt-4 flex md:flex-row md:items-center flex-col md:justify-center md:gap-12">
          <div className="md:w-[40%]">
            <Image src={Imgtwo} alt="ebook ghostwriting services" />
          </div>
          <div className="md:w-[40%]">
            <div className="flex gap-3 text-navy">
              <span className="poppins-bold text-xl text-coral">02</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl poppins-semibold text-sage"> {accentLastWords("Expert")}</h3>
                <h2 className="text-3xl poppins-semibold">
                  {accentLastWords("Editing for Polished Results")}
                </h2>
                <p className="text-sm">
                  Your great story deserves a flawless presentation. Our editing
                  team polishes your manuscript, fixes inconsistencies, and
                  smooths out rough spots to make sure your book reads naturally
                  and professionally
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3rd Row */}
        <div className="md:mt-6 mt-4 flex md:flex-row md:items-center flex-col md:justify-between">
          <div className="md:w-[40%]">
            <div className="flex gap-3 text-navy">
              <span className="poppins-bold text-xl text-coral">03</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl poppins-semibold text-sage">{accentLastWords("Complete")}</h3>
                <h2 className="text-3xl poppins-semibold">
                   {accentLastWords("Publishing Assistance")}
                </h2>
                <p className="text-sm">
                  Navigating the publishing world can be daunting, but with
                  Inkspire Ghostwriting, you’re not alone. We offer support for
                  both traditional and self-publishing routes, helping you get
                  your book into print and online stores with confidence.
                </p>
              </div>
            </div>
          </div>
          <div className="md:w-[40%]">
            <Image src={Imgthree} alt="ghostwriter near me" />
          </div>
        </div>

        {/* 4th Row */}
        <div className="md:mt-8 mt-4 flex md:flex-row md:items-center flex-col md:justify-center gap-12">
          <div className="md:w-[40%]">
            <Image src={Imgfour} alt="hire ghostwriter" />
          </div>
          <div className="md:w-[50%]">
            <div className="flex gap-3 text-navy">
              <span className="poppins-bold text-xl text-coral">04</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl poppins-semibold text-sage">
                  {accentLastWords("Affordable")}
                </h3>
                <h2 className="text-3xl poppins-semibold">
                  {accentLastWords("Ghostwriters Available Ghostwriting services USA")}
                </h2>
                <p className="text-sm">
                  Our professional ghost writing services have competitive rates
                  without compromising on quality. Our ghostwriters for hire
                  provide expert assistance tailored to your needs, whether
                  you’re writing a novel, memoir, or <Link href="/business-book-writing"> business book. </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GhostWritingSectionTwo;
