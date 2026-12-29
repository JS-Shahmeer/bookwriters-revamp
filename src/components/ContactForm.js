"use client";
import React from "react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "@/components/site/LeadFields";

const CLASSES = {
  control: "w-full rounded-md bg-white px-4 py-3 text-navy outline-none focus:ring-2 focus:ring-sage invalid:text-black/45",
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
        className="w-fit cursor-pointer rounded-full bg-sage px-8 py-3 text-white transition hover:bg-navy disabled:opacity-60 poppins-semibold sm:col-span-2"
      >
        {loading ? "Sending..." : "Submit Now"}
      </button>
    </form>
  );
};

export default ContactForm;
