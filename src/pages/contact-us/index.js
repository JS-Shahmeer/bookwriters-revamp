import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import LogoMarquee from "@/components/site/LogoMarquee";
import CtaFormSection from "@/components/site/CtaFormSection";
import ContactBanner from "@/components/contact/ContactBanner";

export default function ContactPage() {
  return (
    <SiteLayout
      title="Contact Us | Nexell Book Writing Services"
      description="Tell us about your book. Nexell's writers, editors and publishing experts will help you choose the right service and plan the next steps."
    >
      <ContactBanner
        title="Let’s Talk"
        lead="About"
        accent="Your Project"
        description="Tell us what you need, what you have in mind, and where you’re stuck. Our team will help you find the right writing, editing or publishing service for your book."
      />

      <div className="mx-auto mt-8 w-[88vw] md:-mt-6 max-w-7xl overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
        <LogoMarquee />
      </div>

      <CtaFormSection
        title="Let’s Start a"
        accent="Conversation!"
        description="Share a few details about your book idea and our team will reach out to plan the next steps with you."
      />
    </SiteLayout>
  );
}
