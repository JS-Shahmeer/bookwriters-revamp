import React from "react";
import Head from "next/head";
import SiteLayout from "@/components/site/SiteLayout";
import EbookHero from "@/components/ebook-writing/EbookHero";
import OverviewSplit from "@/components/ebook-writing/OverviewSplit";
import IncludedGrid from "@/components/ebook-writing/IncludedGrid";
import AudienceCards from "@/components/ebook-writing/AudienceCards";
import ProcessLine from "@/components/ebook-writing/ProcessLine";
import DeliverablesSplit from "@/components/ebook-writing/DeliverablesSplit";
import FaqStack from "@/components/ebook-writing/FaqStack";
import EbookCta from "@/components/ebook-writing/EbookCta";
import EbookContact from "@/components/ebook-writing/EbookContact";
import {
  AUDIENCE,
  CONTACT,
  CTA,
  DELIVERABLES,
  FAQS,
  HERO,
  INCLUDED,
  OVERVIEW,
  PROCESS,
  SERVICE,
  WRITING,
} from "@/components/ebook-writing/ebookContent";

// FAQPage structured data so search engines can show the questions as rich results.
const FAQ_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export default function EbookWritingServices() {
  return (
    <SiteLayout
      title="Ebook Writing Services USA | Kindle Ready | Nexell Writing"
      description="We write and format professional ebooks for Kindle, Kobo & Apple Books. Any genre, any length. Stand out in a crowded market talk to our ebook writers today."
    >
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_SCHEMA }} />
      </Head>
      <EbookHero {...HERO} />
      <OverviewSplit {...OVERVIEW} />
      <IncludedGrid {...INCLUDED} />
      <OverviewSplit {...WRITING} imageFirst />
      <AudienceCards {...AUDIENCE} />
      <ProcessLine {...PROCESS} />
      <DeliverablesSplit {...DELIVERABLES} />
      <FaqStack title="Frequently Asked Questions" items={FAQS} />
      <EbookCta {...CTA} />
      <EbookContact {...CONTACT} service={SERVICE} />
    </SiteLayout>
  );
}
