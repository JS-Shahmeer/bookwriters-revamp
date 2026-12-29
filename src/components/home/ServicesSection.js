import React from "react";
import Image from "next/image";
import Link from "next/link";
import { accentLastWords } from "@/lib/text";
import { SERVICES } from "./homeContent";
import Carousel from "@/components/site/Carousel";
import { QuoteButton } from "@/components/site/Buttons";

export default function ServicesSection() {
  return (
    <section className="relative isolate mt-20 overflow-hidden bg-[url(/homepage-assets/section-three/genre-big-bg.jpg)] bg-cover bg-center py-24">
      <div className="absolute inset-0 -z-10 bg-navy/85" />

      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <h2 className="text-white md:w-1/2 text-4xl leading-tight md:text-5xl">
            Every Stage of Your Book, <span className="text-sage">Handled Expertly.</span>
          </h2>
          <h4 className="animate-float text-mustard md:w-1/2 md:text-right text-5xl md:text-[67px]">
            Our Core <span>Services</span>
          </h4>
        </div>

        <div className="mt-16">
          <Carousel>
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-sage"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-white">
                  <Image
                    src={service.icon}
                    alt=""
                    className="h-9 w-9 object-contain group-hover:animate-shake"
                  />
                </span>
                <h4 className="mt-6 text-2xl text-white poppins-bold">
                  <Link href={service.href} className="hover:text-sage">
                    {accentLastWords(service.title)}
                  </Link>
                </h4>
                <p className="mt-3 text-base text-sage">{service.description}</p>
              </article>
            ))}
          </Carousel>
        </div>

        <div className="mt-14 text-center">
          <QuoteButton label="Find the Right Service" className="!bg-sage" />
        </div>
      </div>
    </section>
  );
}
