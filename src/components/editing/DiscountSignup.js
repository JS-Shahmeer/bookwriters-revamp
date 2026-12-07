"use client";
import React from "react";
import { ArrowDown } from "lucide-react";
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
    <section className="relative py-20">
      <div className="absolute right-[12%] top-24 hidden md:block">
        <TappingHand />
      </div>

      <div className="mx-auto w-[88vw] max-w-5xl text-center">
        <span className="mx-auto -mt-28 mb-16 flex size-20 animate-float items-center justify-center rounded-full bg-white text-navy shadow-xl">
          <ArrowDown className="h-9 w-9" />
        </span>

        <h5 className="text-2xl text-navy md:text-[23px]">Sign up to get access to our exclusive discounts!</h5>

        <form onSubmit={handleSubmit} noValidate className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          <LeadFields form={form} setField={setField} errors={errors} classes={FIELD_CLASSES} rows={4} />
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-[60px] w-full cursor-pointer rounded-[50px] bg-navy px-12 text-white shadow-lg animate-ring-pulse transition hover:bg-sage disabled:opacity-60 poppins-medium sm:w-auto"
            >
              {loading ? "Sending..." : "Submit Now"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
