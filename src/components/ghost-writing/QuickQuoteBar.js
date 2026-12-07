"use client";
import React from "react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";
import SectionTitle from "./SectionTitle";

// Square fields with a thick accent border.
const box = "w-full border-2 border-sage bg-white px-3 text-lg text-navy outline-none placeholder:text-black/45 focus:border-navy";
const FIELD_CLASSES = {
  control: `${box} h-[55px] invalid:text-black/45`,
  textarea: `${box} py-3`,
};

/** Quote form directly under the hero. */
export default function QuickQuoteBar({ title, service }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({ defaults: { service } });

  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-[90vw] max-w-7xl">
        <SectionTitle title={title} />
        <form onSubmit={handleSubmit} noValidate className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          <LeadFields form={form} setField={setField} errors={errors} classes={FIELD_CLASSES} rows={4} />
          <button
            type="submit"
            disabled={loading}
            className="h-14 cursor-pointer bg-sage px-10 text-lg text-white transition-colors duration-300 hover:bg-navy disabled:cursor-wait disabled:opacity-70 poppins-medium sm:col-span-2 sm:justify-self-center"
          >
            {loading ? "Sending…" : "Submit Now"}
          </button>
        </form>
      </div>
    </section>
  );
}
