import React from "react";
import SiteLayout from "@/components/site/SiteLayout";
import LogoMarquee from "@/components/site/LogoMarquee";
import SplitHero from "./SplitHero";
import StatementSection from "./StatementSection";
import FeatureBento from "./FeatureBento";
import ProcessTimeline from "./ProcessTimeline";
import FaqSplit from "./FaqSplit";
import ContactBand from "./ContactBand";

/** Layout for the "More Services" pages (publishing, cover design, marketing). */
export default function StudioServicePage({ service, meta, hero, statement, feature, process, faq, contact }) {
  return (
    <SiteLayout title={meta.title} description={meta.description}>
      <SplitHero {...hero} service={service} />
      <LogoMarquee />
      <StatementSection {...statement} />
      <FeatureBento {...feature} />
      <ProcessTimeline {...process} />
      <FaqSplit {...faq} />
      <ContactBand {...contact} service={service} />
    </SiteLayout>
  );
}
