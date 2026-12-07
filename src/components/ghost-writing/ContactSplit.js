"use client";
import React from "react";
import { accentLastWords } from "@/lib/text";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";

// Underlined fields with small captions.
const line =
  "w-full border-0 border-b-2 border-black/15 bg-transparent px-0 text-navy outline-none transition-colors focus:border-sage";
const FIELD_CLASSES = {
  caption: "block text-sm text-black/70 poppins-medium",
  control: `${line} h-11 invalid:text-black/45`,
  textarea: `${line} py-2`,
};

/** Closing section: pitch on the left, a labelled contact form card on the right. */
export default function ContactSplit({ title, description, service }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({ defaults: { service } });

  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid w-[90vw] max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-sage md:text-5xl">{accentLastWords(title)}</h2>
          <p className="mt-8 text-black/80">{description}</p>
        </div>

        <div className="mx-auto w-full bg-white px-7 pb-7 pt-8 shadow-[0_0_10px_4px_rgba(11,11,11,0.25)] lg:max-w-[80%]">
          <h3 className="text-center text-2xl font-semibold italic text-sage">{accentLastWords("Can’t Reach Us?")}</h3>
          <p className="mt-2 text-center italic text-black/70">
            Drop your details, and we’ll soon respond to your inquiry!
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-2">
            <LeadFields
              form={form}
              setField={setField}
              errors={errors}
              classes={FIELD_CLASSES}
              captions
              messageLabel="Your Project Brief"
              messagePlaceholder=""
            />
            <button
              type="submit"
              disabled={loading}
              className="relative isolate w-full cursor-pointer sm:col-span-2 overflow-hidden border-2 border-sage bg-sage px-6 py-3.5 text-white transition-colors duration-700 before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-0 before:bg-navy before:transition-[width] before:duration-700 hover:border-navy hover:before:w-full disabled:cursor-wait disabled:opacity-70 poppins-medium"
            >
              {loading ? "Sending…" : "Submit Now"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
