import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import ServiceHero from "./ServiceHero";
import WorkSection from "@/components/site/WorkSection";
import TestimonialsSection from "@/components/site/TestimonialsSection";
import LogoMarquee from "@/components/site/LogoMarquee";
import FaqSection from "@/components/site/FaqSection";
import CtaFormSection from "@/components/site/CtaFormSection";
import IntroSection from "./IntroSection";
import ProcessSection from "./ProcessSection";
import HighlightsSection from "./HighlightsSection";
import FeaturesSection from "./FeaturesSection";

const whyHeading = (label) => [
  [
    { text: "Why", className: "text-navy" },
    { text: "Choose", className: "text-sage", accent: true },
  ],
  [
    { text: "INKSPIRE", className: "text-navy" },
    { text: `${label}?`, className: "text-sage", accent: true },
  ],
];

export default function BookWritingPage({
  meta,
  hero,
  intro,
  process,
  highlights,
  features,
  faqs,
  testimonials,
  contact,
  service,
}) {
  return (
    <SiteLayout title={meta.title} description={meta.description}>
      <ServiceHero
        nextSectionId="about"
        bookCover={hero.bookCover}
        image={hero.image}
        title={
          <h1 className="text-4xl leading-tight md:text-5xl xl:text-[clamp(2.25rem,4.9vh,56px)]">
            {hero.title} <span className="text-sage">{hero.highlightedText}</span>
          </h1>
        }
        description={hero.description}
      />
      <IntroSection {...intro} />
      <ProcessSection
        {...process}
        heading={hero.bookCover ? whyHeading(`${hero.bookCover.title} ${hero.bookCover.accent}`) : undefined}
      />
      <HighlightsSection {...highlights} />
      <FeaturesSection {...features} />
      <WorkSection cta="Start My Book" />
      <TestimonialsSection testimonials={testimonials} cta="Join Our Happy Authors" />
      <LogoMarquee />
      <FaqSection faqs={faqs} cta="Still Have Questions? Ask Us" />
      <CtaFormSection
        title={contact.title}
        accent={contact.highlightedText}
        description={contact.description}
        image={contact.image}
        service={service ?? `${hero.bookCover?.title} ${hero.bookCover?.accent}`}
      />
    </SiteLayout>
  );
}
