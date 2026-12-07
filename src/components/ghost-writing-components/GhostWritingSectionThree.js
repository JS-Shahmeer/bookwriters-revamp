import React from "react";
import ImgRight from "../../../public/ghostwriting-page-assets/section-three/section-three-right-img.webp";
import Image from "next/image";
import Link from "next/link";

const GhostWritingSectionThree = () => {
  return (
    <section className="ghost-writing-section-three bg-cover bg-no-repeat py-6">
      <div className="global-container">
        <div className="flex md:flex-row flex-col md:items-center md:justify-between">
          <div className="md:w-[40%] text-white">
            <h2 className="poppins-semibold md:text-5xl text-3xl">
              Your Story. <br />
              <span className="text-sage"> Our Creativity. </span>
            </h2>
            <p className="md:text-xl text-base poppins-medium mt-3">Start your writing journey with our expert team today and watch your ideas reach new heights.</p>
            <div className="flex gap-4 mt-4">
              <Link
                href="/contact-us"
                className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
              >
                Get a Quote
              </Link>
              <Link
                href=""
                className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
              >
                Chat With Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <Image className="w-[80%] mx-auto" src={ImgRight} alt="ghostwriters for hire" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GhostWritingSectionThree;
