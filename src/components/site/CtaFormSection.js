"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "./LeadFields";
import { foldButtonClass } from "./Buttons";
import CtaImage from "../../../public/homepage-assets/section-five/section-five-right.webp";

// Bold underlined fields on the page background.
const FIELD_CLASSES = {
  control:
    "w-full border-0 border-b-[3px] border-navy bg-transparent py-3 text-xl text-navy outline-none placeholder:text-navy/50 focus:border-sage poppins-bold md:text-2xl",
  select:
    "w-full border-0 border-b-[3px] border-navy bg-transparent py-3 text-xl text-navy outline-none focus:border-sage invalid:text-navy/50 poppins-bold md:text-2xl",
  error: "mt-1 block text-sm text-red-500",
};

export default function CtaFormSection({ title, accent, description, service }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({
    defaults: { service },
  });

  return (
    <section id="contact" className="overflow-hidden py-20">
      <div className="mx-auto grid w-[88vw] max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-5xl leading-tight text-navy md:text-[70px] poppins-bold">
            {title}
            <br />
            <span className="text-white [-webkit-text-stroke:1px_black]">{accent}</span>
          </h2>
          <p className="mt-6 text-black/75">{description}</p>

          <form onSubmit={handleSubmit} noValidate className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            <LeadFields form={form} setField={setField} errors={errors} classes={FIELD_CLASSES} rows={3} />
            <button
              type="submit"
              disabled={loading}
              className={`${foldButtonClass} group inline-flex w-fit items-center gap-3 px-8 py-4 text-lg disabled:opacity-60 sm:col-span-2`}
            >
              {loading ? "Sending..." : "Submit Now"}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </button>
          </form>
        </div>

        <div className="hidden justify-center lg:flex">
          <Image src={CtaImage} alt="" className="w-[85%] animate-float drop-shadow-2xl" />
        </div>
      </div>
    </section>
  );
}
