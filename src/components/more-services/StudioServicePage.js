import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import LogoMarquee from "@/components/site/LogoMarquee";
import WorkSection from "@/components/site/WorkSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import PricingPlans from "@/components/editing/PricingPlans";
import SectionHeader from "@/components/editing/SectionHeader";
import SplitHero from "./SplitHero";
import StatementSection from "./StatementSection";
import FeatureBento from "./FeatureBento";
import ProcessTimeline from "./ProcessTimeline";
import FaqSplit from "./FaqSplit";
import ContactBand from "./ContactBand";

const PUBLISHED_HEADING = [
  [{ text: "Explore Our", className: "text-navy" }],
  [{ text: "Published Books", className: "text-sage", accent: true }],
];

/** Layout for the "More Services" pages (publishing, cover design, marketing). */
export default function StudioServicePage({
  service,
  meta,
  hero,
  statement,
  feature,
  whyImage,
  why,
  process,
  packages,
  faq,
  contact,
}) {
  return (
    <SiteLayout title={meta.title} description={meta.description}>
      <SplitHero {...hero} service={service} />
      <LogoMarquee />
      <StatementSection {...statement} />
      <WhyChooseSection
        image={whyImage}
        why={why}
        heading={[
          [{ text: "Why " }, { text: "Choose", className: "text-sage", accent: true }],
          [{ text: "INKSPIRE", className: "text-navy" }, { text: ` for ${service}?` }],
        ]}
      />
      <WorkSection headingLines={PUBLISHED_HEADING} light cta="Start My Book" />
      <FeatureBento {...feature} />
      <ProcessTimeline {...process} />
      {packages && (
        <section className="bg-cream/60 py-16">
          <div className="mx-auto w-[88vw] max-w-7xl">
            <SectionHeader
              eyebrow="Our Pricing"
              title={packages.title}
              accent="Packages"
              subtitle={packages.subtitle}
            />
            <PricingPlans plans={packages.plans} />
          </div>
        </section>
      )}
      <FaqSplit {...faq} />
      <ContactBand {...contact} service={service} />
    </SiteLayout>
  );
}
