import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "./homeContent";
import Carousel from "@/components/site/Carousel";
import { QuoteButton } from "@/components/site/Buttons";

export default function ServicesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy bg-[url(/homepage-assets/section-three/services-bg.png)] bg-cover bg-center py-16">

      <div className="mx-auto w-[88vw] max-w-7xl">
        <div className="text-center">
          <h2 className="text-4xl leading-tight text-cream md:text-[clamp(3rem,6.5vh,64px)]">
            Our Core <span>Services</span>
          </h2>
          <p className="mt-2 text-xl text-cream md:text-[clamp(1.25rem,2.6vh,26px)]">
            Every Stage of Your Book, <span className="font-accent">Handled Expertly.</span>
          </p>
        </div>

        <div className="mt-10">
          <Carousel>
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group flex h-full flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition hover:border-sage"
              >
                <span className="flex size-20 items-center justify-center rounded-full bg-cream">
                  <Image
                    src={service.icon}
                    alt=""
                    className="h-11 w-11 object-contain group-hover:animate-shake"
                  />
                </span>
                <h4 className="mt-5 text-2xl text-white poppins-bold">
                  <Link href={service.href} className="hover:text-sage">
                    {service.title}
                  </Link>
                </h4>
                <p className="mt-3 text-base text-cream/90">{service.description}</p>
              </article>
            ))}
          </Carousel>
        </div>

        <div className="mt-20 text-center">
          <QuoteButton label="Find the Right Service" />
        </div>
      </div>
    </section>
  );
}
