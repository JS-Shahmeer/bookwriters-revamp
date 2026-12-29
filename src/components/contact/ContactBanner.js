import React from "react";
import TrustedBy from "@/components/site/TrustedBy";

/** Photo banner tinted navy, with the same straight edge and logo strip as the other page heroes. */
export default function ContactBanner({ title, lead, accent, description }) {
  return (
    <>
      <section className="relative isolate flex min-h-[80vh] items-center justify-center bg-[url(/contactpage-assets/contact-page-banner.webp)] bg-cover bg-center pb-16 pt-28">
        <div className="absolute inset-0 -z-10 bg-navy/85" />

        <div className="mx-auto w-[88vw] max-w-5xl text-center">
          <h1 className="text-4xl leading-tight text-white md:text-6xl xl:text-[clamp(2.5rem,5.4vh,58px)]">
            {title} {lead} <span>{accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">{description}</p>
        </div>
      </section>
      <div className="bg-navy">
        <TrustedBy />
      </div>
    </>
  );
}
