import React from "react";
import { Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/navigation";

const chipClass =
  "inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-white transition hover:border-sage hover:text-sage poppins-medium";

export default function ContactBand({ title, highlight, description, note, service }) {
  return (
    <section className="px-[4vw] py-24">
      <div className="relative isolate mx-auto grid max-w-7xl gap-12 overflow-hidden rounded-[40px] bg-navy px-8 py-14 md:px-14 lg:grid-cols-2">
        <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-sage/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-20 -z-10 size-96 rounded-full border border-white/10" />

        <div className="flex flex-col justify-center text-white">
          <p className="uppercase tracking-[0.25em] text-mustard poppins-semibold">Get in Touch</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-[46px] poppins-bold">
            {title} <span className="text-mustard">{highlight}</span>
          </h2>
          <p className="mt-6 text-white/80">{description}</p>
          {note && <p className="mt-4 text-white/80">{note}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className={chipClass}>
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className={chipClass}>
              <Mail className="h-4 w-4" />
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-cream p-6 shadow-2xl md:p-8">
          <h3 className="mb-5 text-2xl text-navy">
            Let’s Talk <span className="text-sage">About Your Book</span>
          </h3>
          <ContactForm service={service} />
        </div>
      </div>
    </section>
  );
}
