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

export default function HomePage() {
  return (
    <SiteLayout
      title="Book Writing & Ghostwriting Services USA | Inkspire"
      description="Inkspire offers book writing services, ghostwriting, editing, publishing and marketing for authors across the USA. Hire a ghostwriter. Free consultation."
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
        cta="Still Have Questions? Ask Us"
      />
      <CtaFormSection
        title="Let’s Start a"
        accent="Conversation!"
        description="Tell us a little about your book idea, and our team will get in touch to plan the next steps with you."
      />
    </SiteLayout>
  );
}
