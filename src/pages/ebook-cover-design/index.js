import StudioServicePage from "@/components/more-services/StudioServicePage";
import FeatureImage from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/section-two/15.webp";
import StatementImage from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/section-two/section-two-left-img.webp";
import FaqImage from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";
import Link from "next/link";

export default function EbookCoverDesignPage() {
  const steps = [
    {
      number: "01",
      title: "Concept Discovery",
      description:
        "We learn about your story, your audience, and your goals. Understanding your book deeply helps us create a cover that feels authentic.",
    },
    {
      number: "02",
      title: "Design Planning",
      description:
        "We sketch ideas, select fonts, colors, and imagery, and outline a design roadmap so you know exactly what to expect.",
    },
    {
      number: "03",
      title: "Draft Creation",
      description:
        "Our team creates initial cover drafts. You review, provide feedback, and we refine until the design feels perfect.",
    },
    {
      number: "04",
      title: "Finalization",
      description:
        "We polish the chosen design, ensuring every detail is sharp, visually appealing, and ready for digital or print distribution.",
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
        "A strong cover grabs attention, communicates the story, and encourages readers to explore your book. First impressions matter, especially online.",
    },
    {
      question: "Can you create custom ebook cover designs for any genre?",
      answer:
        "Yes. From romance to thrillers, business to memoirs, every cover is tailored to fit your book’s tone and audience.",
    },
    {
      question: "How do you handle revisions?",
      answer:
        "We include multiple review rounds so you can provide feedback. Your final design is one you feel proud to display.",
    },
    {
      question: "Are your designs suitable for both digital and print?",
      answer:
        "Absolutely. Every ebook cover design is optimized to look perfect on screens and in physical formats like print-on-demand books.",
    },
    {
      question:
        "Can you help with the ebook cover design USA distribution requirements?",
      answer:
        "Yes. We ensure your cover meets technical specifications for Amazon, Apple Books, Kobo, and other platforms.",
    },
  ];

  const hero = {
    accents: ["Ebook", "Memorable to Readers"],
    eyebrow: "Creative Ebook Cover Design",
    title: "Let’s Make Your Ebook Tempting ",
    highlight: " and Memorable to Readers",
    points: [
      "Original covers designed just for your book",
      "Communicate your story without a single word",
      "Designs that shine on screens and print",
      "Work with a team that values your vision",
      "Covers that help your ebook stand out instantly",
    ],
    background: "/more-services-page-assets/ebookcoverdesign-page-assets/section-three/section-three-bg--.webp",
  };

  const statement = {
    image: StatementImage,
    imageAlt: "Custom ebook cover design shown on a book mockup",
    cta: "Design My Ebook Cover",
    badge: "Got a brilliant idea but no time to pen it down? We've got your back.",
    heading: "Custom Ebook Cover Design for Your Authentic Story",
    subheading: "We create visuals that capture attention and invite readers in.",
    body: (
      <>
        {" "}
        Each book has its own voice, and your cover should match it. Our
        custom ebook cover design approach means no stock templates or
        recycled artwork. Instead, we craft something unique that fits
        your story’s tone and genre perfectly. We design covers that feel
        authentic and engaging, from mysteries and thrillers to romances
        and memoirs. We focus on imagery, layout, and fonts that speak
        directly to your readers, ensuring{" "}
        <Link href="/ebook-marketing"> your ebook </Link> gets noticed in
        a crowded digital marketplace.{" "}
      </>
    ),
  };

  const feature = {
    image: FeatureImage,
    imageAlt: "professional ebook cover design",
    badge: "Top Design Services",
    heading: "Professional Ebook Cover Design",
    highlight: " in the USA",
    paragraphs: [
      <>
        <Link href="/book-cover-design"> A great cover </Link> is more
        than just a pretty image. It’s the first impression your readers
        will have of your story. It tells them what to expect, sets the
        tone, and gives your ebook an instant sense of professionalism.
        Our ebook cover design USA services combine artistic creativity
        with strategic thinking, so every cover is not only visually
        appealing but also tailored to your genre and audience.
      </>,
      "When you work with our professional ebook cover design team, you’re not just getting a design. You’re getting a partner who truly understands your story. We take the time to study your book, consider your readers’ preferences, and analyze what makes your genre stand out. This way, your cover doesn’t just attract attention; it speaks directly to the people most likely to enjoy your ebook.",
      <>
        Every element, from the colors to the fonts, from the imagery to
        the layout, is carefully chosen to reflect the heart of your book.
        We aim to make your ebook unforgettable, whether it’s appearing on
        a tablet screen, a phone, or in a <Link href="/ebook-marketing"> digital bookstore. </Link> With a cover
        that connects instantly with readers, <Link href="/ebook-writing-services"> your ebook </Link> will not only
        look professional but also have the power to spark curiosity,
        encourage clicks, and leave a lasting impression.
      </>,
    ],
  };

  const workflow = {
    heading: "Our",
    highlight: " Ebook Cover Design Process in Five Stepss",
    intro: "Every great ebook cover begins with a clear, thoughtful approach. Our five-step process makes sure your cover is polished, compelling, and ready to attract readers.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "We have gathered some questions that authors often ask, so you can understand how our team works and what to expect. Every answer is designed to give clarity and help you feel confident in your ebook’s journey.",
    image: FaqImage,
    items: faqItems,
  };

  const contact = {
    title: "Let’s Design ",
    highlight: " Your Ebook Cover",
    description: "Your story deserves a cover that captures attention and reflects its heart. Partner with our ebook cover design services and let us create a cover that makes readers stop, click, and dive into your book.",
    note: "Let us do something magical and extraordinary for you through our exceptional creativity.",
  };

  return (
    <StudioServicePage
      service="Ebook Cover Design"
      meta={{
        title: "Professional Ebook Cover Design Services in the USA",
        description: "Make your ebook stand out with expert ebook cover design. Our team creates custom and eye-catching covers that capture your story and attract readers.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
