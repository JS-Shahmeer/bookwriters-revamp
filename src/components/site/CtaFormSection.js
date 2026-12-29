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
    "w-full border-0 border-b-[3px] border-navy bg-transparent py-2 text-lg text-navy outline-none placeholder:text-navy/50 focus:border-sage poppins-bold md:text-xl",
  select:
    "w-full border-0 border-b-[3px] border-navy bg-transparent py-2 text-lg text-navy outline-none focus:border-sage invalid:text-navy/50 poppins-bold md:text-xl",
  error: "mt-1 block text-sm text-red-500",
};

export default function CtaFormSection({ title, accent, description, service, image }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({
    defaults: { service },
  });

  return (
    <section id="contact" className="overflow-hidden py-14">
      <div className="mx-auto grid w-[88vw] max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl leading-tight text-navy md:text-[clamp(2.25rem,3vw,48px)] poppins-bold">
            {title}{" "}
            <span className="text-sage">{accent}</span>
          </h2>
          <p className="mt-4 text-navy/75">{description}</p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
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
          <Image src={image ?? CtaImage} alt="" className={`h-auto animate-float drop-shadow-2xl ${image ? "w-full" : "w-[85%]"}`} />
        </div>
      </div>
    </section>
  );
}
