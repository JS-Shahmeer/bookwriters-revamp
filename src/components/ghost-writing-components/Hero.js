import React, { useEffect } from "react";
import BannerRightImg from "../../../public/ghostwriting-page-assets/hero-section/banner-right.webp";
import BannerLeftImg from "../../../public/ghostwriting-page-assets/hero-section/banner-book.webp";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

const Hero = () => {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <section className="ghost-writing-hero-section pt-[120px] bg-cover bg-no-repeat min-h-screen relative overflow-hidden">
      <Image
        className="absolute bottom-4 right-4 w-[25%] z-[1] banner-rotate-img-anim"
        src={BannerLeftImg}
        alt="ghostwriting services"
      />
      <Image
        className="absolute bottom-0 left-0 w-[30%] z-[1]"
        data-aos="fade-up"
        data-aos-delay="500"
        ata-aos-duration="1000"
        src={BannerRightImg}
        alt="ghost writing services"
      />
      <div className="global-container relative z-[2]">
        <div className="max-w-4xl text-center mx-auto">
          <h1 className="text-white poppins-bold md:text-5xl text-3xl">
            Step Into the Extraordinary <br />{" "}
            <span className="text-mustard"> Ghostwriting Services that </span>{" "}
            <br /> Lighten Up Your Stories
          </h1>
          <p className="text-white poppins-medium text-lg mt-3">
            Let us capture your ideas vividly and turn them into captivating
            narratives through our ghostwriting services
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-3">
            <Link
              href="/contact-us"
              className="bg-navy text-white px-6 py-3 rounded-full transition poppins-medium"
            >
              Get Started
            </Link>
            <Link
              href="tel:+11234567890"
              className="bg-mustard text-navy px-6 py-3 rounded-full transition poppins-medium"
            >
              (123) 456-7890
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
