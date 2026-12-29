import React from "react";
import Image from "next/image";
import { STATS } from "@/components/site/siteContent";
import CountUp from "@/components/site/CountUp";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import BooksStrip from "../../../public/homepage-assets/hero-section/home_banner_bottom_img2.webp";

export default function AboutSection() {
  return (
    <section id="about" className="py-14">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <h2 className="text-3xl leading-tight text-navy md:text-4xl xl:text-[clamp(1.75rem,2.15vw,36px)] poppins-bold">
              Your Trusted Partner in <span className="text-sage">Publishing Success</span>
            </h2>
            <p className="mt-5 text-navy/80">
              Inkspire Publisher is a book writing company working with authors across the USA. Whether you arrive with a full outline, a folder of notes or an idea you keep coming back to, our professional book writers will help you turn it into a finished book. Our book writing services cover the whole route to publication: ghostwriting, editing, cover design, publishing and marketing, all handled by one team that listens first.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-[30px]">
              <QuoteButton label="Start My Book" />
              <LiveChatButton variant="dark" />
            </div>
          </div>

          <Image
            src={BooksStrip}
            alt="Books written and published with Inkspire"
            sizes="(min-width: 1024px) 560px, 88vw"
            className="mx-auto h-auto max-h-[42vh] w-full max-w-[560px] animate-float object-contain"
          />
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-y-6">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="flex w-1/2 flex-col items-center text-center md:w-auto"
            >
              <h5 className="text-4xl text-sage md:text-[clamp(2rem,4.4vh,46px)] poppins-bold">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </h5>
              <span className="mt-2 text-sm uppercase tracking-wide text-navy/70 poppins-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
