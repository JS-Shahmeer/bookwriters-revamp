import Link from "next/link";
import React from "react";
import CtaCenter from "../../../public/ghostwriting-page-assets/cta-section/cta-center.webp";
import Image from "next/image";

const GhostWritingSectionCta = () => {
  return (
    <section className="ghost-writing-cta-section ghost-writing-cta-section-bg relative py-8 md:mt-12 md:mb-12">
      <Image
        className="absolute z-[1] right-0 left-[20px] mx-auto bottom-[-50px] md:block hidden"
        src={CtaCenter}
        alt="Professional ghost writing services"
      />
      <div className="global-container relative z-[2]">
        <div className="flex md:flex-row flex-col md:items-end justify-between">
          <div>
            <h2 className="md:text-4xl text-3xl text-white poppins-semibold">
              Be the <span className="text-mustard"> Best</span>, <br /> Leave
              the Rest
            </h2>
            <p className="text-white text-lg poppins-medium mt-3">
              Ghostwriters for hire with a limited-time <br />
              <span className="text-sage"> discounted </span>  package.
            </p>
          </div>
          <div className="md:mb-8 md:mt-0 mt-3">
            <div className="flex gap-4">
              <Link
                href="/contact-us"
                className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
              >
                Let's Get Started
              </Link>
              <Link
                href=""
                className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
              >
                Chat With Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GhostWritingSectionCta;
