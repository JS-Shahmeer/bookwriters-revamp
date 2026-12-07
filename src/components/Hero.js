import React from 'react'
import Image from 'next/image'
import Link from 'next/link';
import { accentLastWords } from '@/lib/text';

import SmallImg1 from "../../public/homepage-assets/hero-section/banner-seal-white-1.png";
import SmallImg2 from "../../public/homepage-assets/hero-section/banner-seal-white-2.png";
import SmallImg3 from "../../public/homepage-assets/hero-section/banner-seal-white-3.png";
import SmallImg4 from "../../public/homepage-assets/hero-section/banner-seal-white-4.png";

import BannerBottomImg from "../../public/homepage-assets/hero-section/home_banner_bottom_img2.webp";

const Hero = () => {
  return (
    <section className="relative text-center text-cream md:pt-28 pt-24 pb-10 overflow-hidden min-h-screen">
      {/* 🔁 Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="homepage-assets/hero-section/video-poster.webp"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="homepage-assets/hero-section/bookwritingvideo-hero.webm" type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      {/* ✅ Content */}
      <div className="relative global-container">
        <h2 className="text-lg mb-2 poppins-bold">
          {accentLastWords("Award-Winning Book Writing Services")}
        </h2>
        <h1 className="text-3xl sm:text-4xl mb-3 poppins-bold">
          Nexell Book Writing Company {" "}
          <span className="text-mustard"> in USA</span>
        </h1>
        <h2 className="text-xl text-mustard poppins-medium mb-6">
          {accentLastWords("Become A Bestselling Author with the most creative bookwriting")}
        </h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <Link
            href="/contact-us"
            className="bg-sage text-white px-6 py-3 rounded-full transition poppins-medium"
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

        <div className="flex justify-center items-center flex-wrap gap-16">
          <Image src={SmallImg1} alt="Book Critics" width={70} height={70} />
          <Image src={SmallImg2} alt="Goodreads Award" width={70} height={70} />
          <Image src={SmallImg3} alt="Pulitzer Prize" width={70} height={70} />
          <Image src={SmallImg4} alt="Booker Prize" width={70} height={70} />
        </div>

        <Image className="w-5/6 mx-auto" src={BannerBottomImg} alt="book writing company in usa" />
      </div>
    </section>
  )
}

export default Hero

