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
import FormulaImage from "../../../public/ghostwriting-page-assets/illustrations/ghost-book-set.webp";
import ReviewsImage from "../../../public/ghostwriting-page-assets/illustrations/ghost-review-books.webp";

const SERVICE = "Ghostwriting";

const partnerCards = [
  {
    icon: Feather,
    title: "Professional Ghostwriting Services",
    text: "Our writers work with academics, entrepreneurs and creatives. We take time to understand your voice and story first, so the finished book feels true to you.",
  },
  {
    icon: BookOpenCheck,
    title: "Editing for Polished Results",
    text: "Your story deserves a clean presentation. Our editors fix inconsistencies and smooth rough spots so your book reads naturally and professionally.",
  },
  {
    icon: Rocket,
    title: "Complete Publishing Assistance",
    text: "Whether you choose traditional or self-publishing, you’re not alone. We help you get your book into print and online stores with confidence.",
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
      "Once the manuscript is final, our editors polish it line by line, and our designers create a cover that captures your book at a glance.",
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
      "Everything from the first brainstorming session to the final edit, so your book is well crafted and ready to publish.",
  },
  {
    question: "How involved will I be during the writing process?",
    answer:
      "As involved as you wish, from sharing basic ideas to reviewing chapters and giving feedback along the way. We keep you in the loop.",
  },
  {
    question: "Why choose Inkspire Ghostwriting for your project?",
    answer:
      "We focus on your voice and vision. Our ghostwriting services give you a dedicated writer, editorial review and support through to publishing.",
  },
  {
    question: "How much does it cost to hire a ghostwriter?",
    answer:
      "The cost depends on the length of the book, the genre, how much research it needs and which extra services you add. After a free consultation we give you a clear quote, so there are no surprises later.",
  },
  {
    question: "Are revisions included after the manuscript is completed?",
    answer: "Yes. We include revisions so the final book reflects what you want.",
  },
  {
    question: "Will my name go on the book, and is the project confidential?",
    answer:
      "Yes to both. A ghostwriter works behind the scenes, so your name goes on the cover and the finished book is yours. We keep your project private and are happy to sign an NDA.",
  },
  {
    question: "Do you offer publishing help?",
    answer:
      "Yes. We can help with formatting, distribution and the other steps needed to get your book published.",
  },
];

export default function GhostWritingServicesPage() {
  return (
    <SiteLayout
      title="Ghostwriting Services in the USA | Hire a Ghostwriter"
      description="Hire a professional ghostwriter who writes in your voice. Our ghostwriting services cover drafting, editing, cover design and publishing, all confidential."
    >
      <GhostHero
        lead="Step Into the Extraordinary:"
        title="Ghostwriting Services That Bring Your Story to Life"
        description="Is your story ready to be told, but the words won’t come? Hire a ghostwriter who captures your ideas and turns them into an engaging book that sounds like you. Everything you share with us stays confidential."
        ctaLabel="Hire a Ghostwriter Today!"
      />
      <QuickQuoteBar title="Can’t Reach Us?" service={SERVICE} />
      <CtaBand
        lead="From Idea to Finished Book:"
        title="Your Story, Our Creativity"
        description="Hand your idea to writers who love a good story. Tell us about your book, and our ghostwriters for hire will help you plan the first step."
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
        text="Good communication keeps your book moving. It starts with a thorough conversation about your topic or story, and we keep you informed from there."
        steps={steps}
        cta="Talk to a Ghostwriter"
      />
      <FormulaSplit
        title="Planning » Writing » Designing = Your Book Customization Formula"
        image={FormulaImage}
        imageAlt="Three finished books with a fountain pen, an envelope and a leather journal"
      >
        <p>
          We know that <Link href="/ebook-writing-services">writing a book</Link> is a real challenge, but that doesn’t mean your ideas should stay unwritten. Whether you have an outline or just a spark, our team handles everything from drafting <Link href="/book-editing">to editing</Link>, so you can focus on
          your message.
        </p>
        <p>
          <Link href="/">At Inkspire</Link>, we don’t stop at writing. We guide you through the{" "}
          <Link href="/book-publishing">publishing process</Link> and{" "}
          <Link href="/book-marketing">marketing strategies</Link> so your book reaches the right audience.
        </p>
        <p>
          Wondering what a book ghostwriter actually does? Your ghostwriter interviews you, studies your notes and writes the manuscript in your voice, while your name goes on the cover. If you are weighing up a ghostwriter for hire against writing the book yourself, the real difference is time: someone else takes on the drafting, so the book is not squeezed in between everything else you do.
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
        description="Your idea is unique, and it deserves a team that will carry it from start to finish. We’re with you from the first conversation to the published book."
        service={SERVICE}
      />
    </SiteLayout>
  );
}
