import React from "react";
import Link from "next/link";
import { BookOpenCheck, Feather, Rocket } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import LogoMarquee from "@/components/site/LogoMarquee";
import { WORK_SAMPLES } from "@/components/site/siteContent";
import { TESTIMONIALS } from "@/components/home/homeContent";
import GhostHero from "@/components/ghost-writing/GhostHero";
import QuickQuoteBar from "@/components/ghost-writing/QuickQuoteBar";
import CtaBand from "@/components/ghost-writing/CtaBand";
import ProjectsStrip from "@/components/ghost-writing/ProjectsStrip";
import PartnerCards from "@/components/ghost-writing/PartnerCards";
import ProcessZigzag from "@/components/ghost-writing/ProcessZigzag";
import FormulaSplit from "@/components/ghost-writing/FormulaSplit";
import ReviewsSlider from "@/components/ghost-writing/ReviewsSlider";
import FaqAccordion from "@/components/ghost-writing/FaqAccordion";
import ContactSplit from "@/components/ghost-writing/ContactSplit";
import FormulaImage from "../../../public/ghostwriting-page-assets/section-one/section-one-right-img.webp";
import ReviewsImage from "../../../public/ghostwriting-page-assets/section-one/section-one-right-img1.jpg";

const SERVICE = "Ghostwriting";

const partnerCards = [
  {
    icon: Feather,
    title: "Professional Ghostwriting Services",
    text: "Our writers have worked with academics, entrepreneurs and creatives. We take the time to understand your voice and story first, so the finished book feels true to you.",
  },
  {
    icon: BookOpenCheck,
    title: "Editing for Polished Results",
    text: "Your story deserves a flawless presentation. Our editors fix inconsistencies and smooth out rough spots so your book reads naturally and professionally.",
  },
  {
    icon: Rocket,
    title: "Complete Publishing Assistance",
    text: "Traditional or self-publishing, you’re not alone. We help you get your book into print and online stores with confidence.",
  },
];

const steps = [
  {
    title: "The Writing Phase Begins",
    description:
      "Your dedicated ghostwriter starts drafting from the outline we agreed together, staying true to your voice, tone and ideas.",
  },
  {
    title: "Review and Revisions",
    description:
      "Every chapter is checked by our editors before it reaches you. Share your feedback and we revise until each page feels like yours.",
  },
  {
    title: "Editing and Cover Design",
    description:
      "Once the manuscript is final, our editors polish it line by line and our designers create a cover that captures your book at a glance.",
  },
  {
    title: "Publishing and Marketing Support",
    description:
      "Ready to share it with the world? Our publishing and marketing teams can take your book from manuscript to bookshelves.",
  },
];

const faqs = [
  {
    question: "What exactly do your ghostwriting services cover?",
    answer:
      "We offer everything from initial brainstorming to final edits to make sure that your book is well-crafted and ready to publish.",
  },
  {
    question: "How involved will I be during the writing process?",
    answer:
      "You can be as involved as you wish, from sharing basic ideas to reviewing chapters and giving feedback throughout. We always keep our clients in the loop.",
  },
  {
    question: "Why choose Nexell Ghostwriting for your project?",
    answer:
      "We deliver professional ghostwriting services USA with dedication to your voice and vision to make sure your story succeeds.",
  },
  {
    question: "What are your pricing options?",
    answer:
      "Our prices depend on the scope of the project, but we always aim to keep services affordable and transparent. Contact us for a personalized quote.",
  },
  {
    question: "Are revisions included after the manuscript is completed?",
    answer: "Yes, we provide revisions so that you can make sure the final book reflects exactly what you want.",
  },
  {
    question: "Do you offer publishing help?",
    answer:
      "Absolutely. We assist with formatting, distribution, and guidance to get your book published without any problems.",
  },
];

export default function GhostWritingServicesPage() {
  return (
    <SiteLayout
      title="Professional Ghostwriting Services USA | Nexell Book Writing"
      description="Your story, your voice written by our expert ghostwriters. We handle everything from first draft to final polish. Confidential, affordable & 100% yours. Get a free quote today."
    >
      <GhostHero
        lead="Step Into the Extraordinary:"
        title="Ghostwriting Services That Bring Your Story to Life"
        description="Is your story ready to be told, but the right words won’t come? Our ghostwriters capture your ideas vividly and turn them into captivating narratives that sound like you and stay with your readers."
        ctaLabel="Hire a Ghostwriter Today!"
      />
      <QuickQuoteBar title="Can’t Reach Us?" service={SERVICE} />
      <CtaBand
        lead="Be the Best, Leave the Rest:"
        title="Your Story, Our Creativity"
        description="Hand your idea to writers who live for great stories. Our ghostwriters for hire are available with a limited-time discounted package, so there has never been a better time to start."
      />
      <ProjectsStrip
        title="Our Ghostwriting Projects"
        text="Let our ghostwriting team help you."
        projects={WORK_SAMPLES}
        cta="Start My Book"
      />
      <PartnerCards title="We Are Your Partners in Compelling Stories" cards={partnerCards} cta="Get a Free Quote" />
      <ProcessZigzag
        title="Get in Touch With a Ghostwriting Consultant"
        text="Good communication moves your book forward. A thorough chat about your topic or story is the first step to making your book a success, and from there our process keeps you in the loop."
        steps={steps}
        cta="Talk to a Ghostwriter"
      />
      <FormulaSplit
        title="Planning » Writing » Designing = Your Book Customization Formula"
        image={FormulaImage}
        imageAlt="A writer’s study with a desk surrounded by towering stacks of books"
      >
        <p>
          We know that <Link href="/ebook-writing-services">writing a book</Link> is a real challenge, but that
          doesn’t mean you can’t share your vision. Whether you have an outline or just a spark of an idea, our
          team handles everything from drafting <Link href="/book-editing">to editing</Link>, so you can focus on
          your message.
        </p>
        <p>
          <Link href="/">At Nexell</Link>, we don’t stop at writing. We guide you through the{" "}
          <Link href="/book-publishing">publishing process</Link> and{" "}
          <Link href="/book-marketing">marketing strategies</Link> so your book reaches the right audience.
        </p>
      </FormulaSplit>
      <LogoMarquee />
      <ReviewsSlider
        eyebrow="Happy Readers"
        title="Hear What Our Clients Have to Say"
        image={ReviewsImage}
        testimonials={TESTIMONIALS}
        cta="Become Our Next Success Story"
      />
      <FaqAccordion title="Frequently Asked Questions" items={faqs} />
      <ContactSplit
        title="Professional Ghostwriting That Gives New Life to Your Words"
        description="Your idea is unique, and you need a team that will take it from start to finish. We’re with you at every step, from the first conversation to the published book, so your legacy can live on in words."
        service={SERVICE}
      />
    </SiteLayout>
  );
}
