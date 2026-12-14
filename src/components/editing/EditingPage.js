import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { accentLastWords, trimText } from "@/lib/text";
import SiteLayout from "@/components/site/SiteLayout";
import ScrollSlideHeading from "@/components/site/ScrollSlideHeading";
import WorkSection from "@/components/site/WorkSection";
import TestimonialsSection from "@/components/site/TestimonialsSection";
import LogoMarquee from "@/components/site/LogoMarquee";
import FaqSection from "@/components/site/FaqSection";
import CtaFormSection from "@/components/site/CtaFormSection";
import { QuoteButton } from "@/components/site/Buttons";
import EditingHero from "./EditingHero";
import DiscountSignup from "./DiscountSignup";
import SectionHeader from "./SectionHeader";
import ZigzagRow from "./ZigzagRow";
import PricingPlans from "./PricingPlans";
import {
  OFFER_ROW_IMAGES,
  SERVICE_ROW_IMAGES,
  TESTIMONIAL_HEADING,
  WHY_IMAGES,
  expertHeading,
} from "./editingContent";

const highlighted = (text, highlight) => (
  <>
    {text} <span className="text-sage">{trimText(highlight)}</span>
  </>
);

export default function EditingPage({
  meta,
  serviceName,
  expertLine,
  showcaseImage,
  hero,
  serviceIntro,
  serviceDetail,
  specialty,
  included,
  plans,
  faqs,
  faqImage,
  testimonials,
  contact,
}) {
  return (
    <SiteLayout title={meta.title} description={meta.description}>
      <EditingHero {...hero} />
      <DiscountSignup serviceName={serviceName} />

      <section className="overflow-hidden px-4">
        <ScrollSlideHeading
          as="h3"
          lines={expertHeading(expertLine)}
          lineClassName="justify-center"
          className="text-center text-4xl leading-[1.2] md:text-6xl xl:text-[clamp(3rem,7.5vh,80px)]"
        />
      </section>

      <section className="py-10">
        <Image src={showcaseImage} alt="" className="mx-auto w-[88vw] max-w-4xl rounded-2xl object-contain" />
      </section>

      <section className="overflow-hidden pb-4 pt-16">
        <div className="mx-auto w-[88vw] max-w-7xl">
          <SectionHeader
            eyebrow="Our Service"
            title="Professional"
            accent={`${serviceName} Services`}
            subtitle={`Hire Professional ${serviceName} Services`}
          />
          <ZigzagRow
            framed
            title={highlighted(serviceIntro.title, serviceIntro.highlight)}
            paragraphs={serviceIntro.paragraphs}
            image={SERVICE_ROW_IMAGES[0]}
          />
          <ZigzagRow
            framed
            reverse
            eyebrow={serviceDetail.tagline}
            title={highlighted(serviceDetail.heading, serviceDetail.highlight)}
            paragraphs={[serviceDetail.description]}
            image={SERVICE_ROW_IMAGES[1]}
          />
        </div>
      </section>

      <WorkSection cta="Start My Book" />

      <section className="overflow-hidden pb-4 pt-16">
        <div className="mx-auto w-[88vw] max-w-7xl">
          <SectionHeader
            eyebrow="Included"
            title="Our"
            accent={`${serviceName} Services`}
            subtitle="Here is what you get when you work with Nexell:"
          />
          <ZigzagRow
            badge="Custom Quote"
            ctaLabel="Start Now"
            title={highlighted(specialty.title, specialty.highlight)}
            paragraphs={[specialty.description]}
            image={OFFER_ROW_IMAGES[0]}
          />
          <ZigzagRow
            reverse
            badge="Custom Quote"
            ctaLabel="Start Now"
            title={highlighted(included.heading, included.highlight)}
            paragraphs={[included.description]}
            image={OFFER_ROW_IMAGES[1]}
          >
            <ul className="grid gap-3 sm:grid-cols-2">
              {included.listItems.map((item) => (
                <li key={item} className="flex items-start gap-2 text-navy poppins-medium">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  {item}
                </li>
              ))}
            </ul>
          </ZigzagRow>
        </div>
      </section>

      <section className="overflow-hidden py-16">
        <div className="mx-auto w-[88vw] max-w-7xl">
          <SectionHeader
            eyebrow="Our Pricing"
            title={serviceName.split(" ").pop()}
            accent="Packages"
            subtitle="Every manuscript is different, so every quote is tailored to yours. Pick the level of support you need and we’ll price it for your project."
          />
          <PricingPlans plans={plans} />
        </div>
      </section>

      <section className="overflow-hidden pb-16">
        <div className="mx-auto w-[88vw] max-w-7xl">
          <SectionHeader
            title="Why It"
            accent="Matters"
            subtitle={`How professional ${serviceName.toLowerCase()} helps your book reach readers.`}
          />
          <div className="grid items-stretch gap-8 lg:grid-cols-3">
            <Image src={WHY_IMAGES[0]} alt="" className="h-full min-h-72 w-full rounded-2xl object-cover" />
            <div className="flex flex-col items-start justify-center rounded-2xl bg-cream/60 p-[30px]">
              <h2 className="text-3xl text-navy">{accentLastWords(included.tagline)}</h2>
              <p className="py-[18px] leading-[1.9] text-navy/80 [&_a]:text-sage [&_a]:underline">
                {included.bottomText}
              </p>
              <QuoteButton label="Read More" arrow className="!bg-navy" />
            </div>
            <Image src={WHY_IMAGES[1]} alt="" className="h-full min-h-72 w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      <TestimonialsSection testimonials={testimonials} headingLines={TESTIMONIAL_HEADING} cta="Join Our Happy Authors" />
      <LogoMarquee />
      <FaqSection faqs={faqs} image={faqImage?.src} imageAlt={faqImage?.alt} cta="Still Have Questions? Ask Us" />
      <CtaFormSection
        title={contact.title}
        accent={contact.highlightedText}
        description={contact.description}
        service={serviceName}
      />
    </SiteLayout>
  );
}
