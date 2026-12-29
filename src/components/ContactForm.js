"use client";
import React from "react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";
import { ArrowRight } from "lucide-react";

const CLASSES = {
  control: "w-full rounded-lg bg-white px-4 py-3 shadow-md text-navy outline-none focus:ring-2 focus:ring-sage invalid:text-black/45",
};

/** White rounded fields on a glass or cream card (More Services pages). */
const ContactForm = ({ service }) => {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({ defaults: { service } });

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
      <LeadFields form={form} setField={setField} errors={errors} classes={CLASSES} icons />
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-sage px-8 py-3 text-white shadow-lg transition hover:bg-navy disabled:opacity-60 poppins-semibold sm:col-span-2"
      >
        {loading ? "Sending..." : "Submit Now"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
};

export default ContactForm;
