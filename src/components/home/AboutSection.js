import React from "react";
import Image from "next/image";
import { STATS } from "@/components/site/siteContent";
import CountUp from "@/components/site/CountUp";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import BooksStrip from "../../../public/homepage-assets/hero-section/home_banner_bottom_img2.webp";

export default function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl leading-tight text-black md:text-[46px] poppins-bold">
              Your Trusted Partner
              <br />
              in <span className="text-navy">Publishing Success</span>
            </h2>
            <p className="mt-6 text-black/80">
              Every bestseller started as an idea someone believed in. At Nexell, we listen to your
              story, shape it with care, and see it through editing, publishing and marketing, so the
              book on the shelf is the one you always imagined.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-[30px]">
              <QuoteButton label="Start My Book" />
              <LiveChatButton variant="dark" />
            </div>
          </div>

          <Image
            src={BooksStrip}
            alt="Books written and published with Nexell"
            sizes="(min-width: 1024px) 560px, 88vw"
            className="mx-auto h-auto w-full max-w-[560px] animate-float"
          />
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-y-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="flex w-1/2 animate-float flex-col items-center text-center md:w-auto"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <h5 className="text-4xl text-navy md:text-[46px] poppins-bold">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </h5>
              <span className="mt-2 text-sm uppercase tracking-wide text-black/70 poppins-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
