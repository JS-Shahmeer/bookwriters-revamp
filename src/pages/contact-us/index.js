import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import CtaFormSection from "@/components/site/CtaFormSection";
import ContactBanner from "@/components/contact/ContactBanner";

export default function ContactPage() {
  return (
    <SiteLayout
      title="Contact Us | Free Book Writing Consultation | Inkspire"
      description="Contact Inkspire Publisher for a free book writing consultation and a quote on ghostwriting, editing, cover design, publishing or marketing."
    >
      <ContactBanner
        title="Let’s Talk"
        lead="About"
        accent="Your Project"
        description="Tell us what you’re working on and where you’re stuck, and book a free book writing consultation. We’ll point you to the writing, editing or publishing service that fits your book."
      />

      <CtaFormSection
        title="Let’s Start a"
        accent="Conversation!"
        description="Share a few details about your book, and our team will get in touch to plan the next steps with you."
      />
    </SiteLayout>
  );
}
