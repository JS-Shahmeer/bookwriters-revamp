import StudioServicePage from "@/components/more-services/StudioServicePage";
import IntroSet from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/illustrations/cover-intro-set.webp";
import ThreeSteps from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/illustrations/cover-three-steps.webp";
import DesignDesk from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/illustrations/cover-design-desk.webp";
import Link from "next/link";

export default function EbookCoverDesignPage() {
  const steps = [
    {
      number: "01",
      title: "Concept Discovery",
      description:
        "We learn about your story, audience and goals so the cover feels true to your book.",
    },
    {
      number: "02",
      title: "Design Planning",
      description:
        "We sketch ideas and choose fonts, colors and imagery, then outline a design plan so you know what to expect.",
    },
    {
      number: "03",
      title: "Draft Creation",
      description:
        "Our team creates first drafts. You review them and share feedback, and we refine until the design feels right.",
    },
    {
      number: "04",
      title: "Finalization",
      description:
        "We polish the chosen design so every detail is sharp and ready for digital or print.",
    },
    {
      number: "05",
      title: "Delivery & Support",
      description:
        "You receive your final cover files along with support for any formatting adjustments or questions about use.",
    },
  ];

  const faqItems = [
    {
      question: "Why is a professional ebook cover design important?",
      answer:
        "A strong cover grabs attention, hints at the story and invites readers to look closer. First impressions matter, especially online.",
    },
    {
      question: "Can you create custom ebook cover designs for any genre?",
      answer:
        "Yes. From romance and thrillers to business and memoir, each cover is designed around your book’s tone and audience.",
    },
    {
      question: "How do you handle revisions?",
      answer:
        "We include several review rounds, so your feedback shapes a final design you are proud to show.",
    },
    {
      question: "Are your designs suitable for both digital and print?",
      answer:
        "Yes. Each ebook cover is designed to look good on screens and can be adapted for print-on-demand.",
    },
    {
      question:
        "Can you help with the ebook cover design USA distribution requirements?",
      answer:
        "Yes. We prepare covers that meet the technical specifications for Amazon, Apple Books, Kobo and other platforms.",
    },
  ];

  const hero = {
    accents: ["Ebook", "Memorable to Readers"],
    eyebrow: "Creative Ebook Cover Design",
    title: "Ebook Cover Design That Makes Your Book Tempting ",
    highlight: " and Memorable to Readers",
    points: [
      "Original covers designed for your book",
      "A cover that suggests your story at a glance",
      "Designs that look sharp on screen and in print",
      "Work with a team that values your vision",
      "Covers that help your ebook stand out instantly",
    ],
    background: "/more-services-page-assets/ebookcoverdesign-page-assets/section-three/section-three-bg--.webp",
  };

  const statement = {
    image: IntroSet,
    wideImage: true,
    imageAlt: "Finished book covers beside a laptop, colour swatches and a drawing tablet",
    cta: "Design My Ebook Cover",
    badge: "Ebook ready to publish but missing a cover? We’ve got your back.",
    heading: "Custom Ebook Cover Design for Your Authentic Story",
    subheading: "We create visuals that capture attention and invite readers in.",
    body: (
      <>
        {" "}
        Each book has its own voice, and the cover should match it. Our custom ebook cover design avoids stock templates and recycled artwork. We create something that fits your tone and genre, from mysteries and thrillers to romance and memoir, with imagery, layout and fonts that speak to your readers, so{" "}
        <Link href="/ebook-marketing"> your ebook </Link> gets noticed in a crowded digital marketplace. Whether you need Kindle cover design or a cover for Kobo and Apple Books, we deliver the sizes and file types each store asks for.{" "}
      </>
    ),
  };

  const feature = {
    image: DesignDesk,
    wideImage: true,
    imageAlt: "Professional ebook cover design",
    badge: "Custom Design Services",
    heading: "Professional Ebook Cover Design",
    highlight: " in the USA",
    paragraphs: [
      <>
        <Link href="/book-cover-design"> A great cover </Link> is more than a pretty picture. It is the first impression of your story. It sets the tone, tells readers what to expect and makes your ebook look professional. Our ebook cover design services in the USA pair creativity with strategy, so each cover suits its genre and audience.
      </>,
      "When you work with our ebook cover design team, you get more than a design. We study your book, think about your readers’ tastes and look at what stands out in your genre, so the cover speaks to the people most likely to enjoy it.",
      <>
        Every color, font, image and layout choice reflects the heart of your book, whether it appears on a tablet, a phone or in a <Link href="/ebook-marketing"> digital bookstore. </Link> With a cover that connects quickly, <Link href="/ebook-writing-services"> your ebook </Link> will look professional, spark curiosity, encourage clicks and leave a lasting impression.
      </>,
    ],
  };

  const workflow = {
    heading: "Our",
    highlight: " Ebook Cover Design Process in Five Steps",
    intro: "A great ebook cover starts with a clear, thoughtful approach. Our five-step process helps yours look polished, appealing and ready for readers.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "These are the questions authors ask us most about ebook covers, so you know how we work and what to expect.",
    items: faqItems,
  };

  const contact = {
    title: "Let’s Design ",
    highlight: " Your Ebook Cover",
    description: "Your story deserves a cover that catches the eye and reflects its heart. Let us design one that makes readers stop, click and dive into your book.",
    note: "Tell us about your story, and let’s create something distinctive together.",
  };

  return (
    <StudioServicePage
      service="Ebook Cover Design"
      meta={{
        title: "Ebook Cover Design Services in the USA | Inkspire",
        description: "Custom ebook cover design for every genre: original artwork that looks sharp at thumbnail size and meets Kindle, Kobo and Apple Books requirements.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      whyImage={ThreeSteps}
      why={{
        title: "Covers Made",
        accent: "for Small Screens",
        text: "Most readers first see an ebook cover as a thumbnail. We design with that in mind, using clear titles, strong contrast and imagery that still reads well on a phone.",
      }}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
