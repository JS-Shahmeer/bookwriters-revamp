import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import WorkSection from "@/components/site/WorkSection";
import TestimonialsSection from "@/components/site/TestimonialsSection";
import LogoMarquee from "@/components/site/LogoMarquee";
import FaqSection from "@/components/site/FaqSection";
import CtaFormSection from "@/components/site/CtaFormSection";
import HeroBanner from "@/components/home/HeroBanner";
import AboutSection from "@/components/home/AboutSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ServicesSection from "@/components/home/ServicesSection";
import { FAQS, TESTIMONIALS } from "@/components/home/homeContent";
import FaqImage from "../../public/homepage-assets/section-four/section-four-right---.png";

export default function HomePage() {
  return (
    <SiteLayout
      title="Nexell Book Writing | Ghostwriting & Publishing Services USA"
      description="From idea to published book Nexell's expert ghostwriters capture your voice across fiction, memoir, business & more. Free consultation. 250+ authors served across the USA."
    >
      <HeroBanner />
      <AboutSection />
      <WhyChooseSection />
      <ServicesSection />
      <WorkSection cta="Start My Book" />
      <TestimonialsSection testimonials={TESTIMONIALS} cta="Join Our Happy Authors" />
      <LogoMarquee />
      <FaqSection
        faqs={FAQS}
        image={FaqImage}
        imageAlt="Open book showing a finished chapter layout"
        imageClassName="[mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_72%)]"
        cta="Still Have Questions? Ask Us"
      />
      <CtaFormSection
        title="Let’s Start a"
        accent="Conversation!"
        description="Tell us a little about your book idea and our team will reach out to plan the next steps with you."
      />
    </SiteLayout>
  );
}
