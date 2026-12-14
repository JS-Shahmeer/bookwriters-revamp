"use client";
import React from "react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";
import TappingHand from "./TappingHand";

// Pill-shaped white fields with a soft shadow.
const pill =
  "w-full border-0 bg-white px-8 text-navy shadow-[0_0_12px_#00000042] outline-none focus:ring-2 focus:ring-sage";
const FIELD_CLASSES = {
  control: `${pill} h-[60px] rounded-[50px] invalid:text-black/45`,
  textarea: `${pill} rounded-[30px] py-5`,
  error: "mt-1 block pl-6 text-left text-sm text-red-500",
  icon: "pointer-events-none absolute right-6 top-5 h-5 w-5 text-black/35",
};

export default function DiscountSignup({ serviceName }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({
    defaults: { service: serviceName },
  });

  return (
    <section className="relative py-14">
      <div className="absolute right-[12%] top-24 hidden md:block">
        <TappingHand />
      </div>

      <div className="mx-auto w-[88vw] max-w-5xl text-center">
        <h2 className="text-4xl leading-tight text-navy md:text-[clamp(2.75rem,6vh,64px)]">
          Tell Us About <span>Your Manuscript</span>
        </h2>
        <p className="mt-4 text-lg text-navy/80">Sign up to get access to our exclusive discounts!</p>

        <form onSubmit={handleSubmit} noValidate className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          <LeadFields form={form} setField={setField} errors={errors} classes={FIELD_CLASSES} rows={4} />
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-[60px] w-full cursor-pointer rounded-[50px] bg-sage px-12 text-white shadow-lg animate-ring-pulse transition hover:bg-navy disabled:opacity-60 poppins-medium sm:w-auto"
            >
              {loading ? "Sending..." : "Submit Now"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
