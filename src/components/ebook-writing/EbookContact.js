"use client";
import React from "react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";
import { ADDRESS, ADDRESS_HREF, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/navigation";
import { DisplayHeading, EbookSection, Eyebrow, GoldLine } from "./Editorial";

// Caption style lives on a span so the inputs inside each <label> don't inherit it.
const captionClass = "block text-xs uppercase tracking-[.12em] text-navy poppins-bold";
const FIELD_CLASSES = {
  caption: captionClass,
  control:
    "mt-3 block h-[50px] w-full border border-black/15 bg-white px-4 text-sm text-navy outline-none transition-colors placeholder:text-black/40 focus:border-sage invalid:text-black/40",
  textarea:
    "mt-3 block w-full border border-black/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-black/40 focus:border-sage",
  error: "mt-1.5 block text-sm text-red-600",
};

/** Closing contact block: pitch and direct details on the left, a project form card on the right. */
export default function EbookContact({ eyebrow, title, text, service }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({ defaults: { service } });

  return (
    <EbookSection id="contact" className="scroll-mt-24 py-[60px] lg:py-[90px]">
      <div className="grid items-start gap-[38px] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1fr)] lg:gap-[75px]">
        <div>
          <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>
          <DisplayHeading className="text-[34px] md:text-[clamp(38px,4vw,58px)]">{title}</DisplayHeading>
          <GoldLine className="my-[22px]" />
          <p className="text-[17px] leading-[1.75] text-black/65">{text}</p>
          <address className="mt-10 space-y-3 not-italic text-navy">
            <a href={`mailto:${EMAIL}`} className="block poppins-semibold hover:text-sage">
              {EMAIL}
            </a>
            <a href={PHONE_HREF} className="block poppins-semibold hover:text-sage">
              {PHONE_DISPLAY}
            </a>
            <a href={ADDRESS_HREF} target="_blank" rel="noopener noreferrer" className="block hover:text-sage">
              {ADDRESS}
            </a>
          </address>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-x-[18px] gap-y-7 border border-mustard bg-white/80 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.06)] sm:grid-cols-2 sm:p-10"
        >
          <LeadFields
            form={form}
            setField={setField}
            errors={errors}
            classes={FIELD_CLASSES}
            captions
            messageLabel="Project Details"
            messagePlaceholder="Tell us about your ebook idea, audience, timeline or publishing goals"
            rows={5}
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center justify-self-start border border-navy bg-navy px-[26px] text-xs uppercase tracking-[.12em] text-white transition-colors duration-300 hover:border-black hover:bg-black disabled:cursor-wait disabled:opacity-70 poppins-bold max-sm:w-full sm:col-span-2"
          >
            {loading ? "Sending…" : "Submit Now"}
          </button>
        </form>
      </div>
    </EbookSection>
  );
}
