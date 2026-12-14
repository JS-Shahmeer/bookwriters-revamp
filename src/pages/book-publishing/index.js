import StudioServicePage from "@/components/more-services/StudioServicePage";
import FeatureImage from "../../../public/more-services-page-assets/bookpublishing-page-assets/section-two/5.png";
import StatementImage from "../../../public/more-services-page-assets/bookpublishing-page-assets/section-two/section-two-left-img.webp";
import FaqImage from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";
import Link from "next/link";

export default function BookPublishingPage() {
  const steps = [
    {
      number: "01",
      title: "Manuscript Review",
      description:
        "We read your draft carefully and suggest ways to strengthen its structure, flow, and clarity.",
    },
    {
      number: "02",
      title: "Design & Formatting",
      description:
        "Our designers craft a layout that matches your book’s genre and tone to make it a pleasure to read.",
    },
    {
      number: "03",
      title: "Editing & Proofing",
      description:
        "We polish every sentence to make sure your message comes through clearly and professionally.",
    },
    {
      number: "04",
      title: "Publishing Setup",
      description:
        "We prepare your files for digital and print release to make sure that they meet all platform requirements.",
    },
    {
      number: "05",
      title: "Distribution & Promotion",
      description:
        "We help get your book into readers’ hands with smart marketing and wide distribution channels.",
    },
  ];

  const faqItems = [
    {
      question: "What does the book publishing service include?",
      answer:
        "We take care of everything from polishing your manuscript to designing the cover, formatting the pages, and setting up sales channels so your book is ready for readers.",
    },
    {
      question: "How are you different from other book publishing companies?",
      answer:
        "We keep you involved at every step and offer personal updates and advice so you feel confident about how your book is taking form.",
    },
    {
      question: "Do I have to use all your services?",
      answer:
        "No. Our book editing and publishing services are adjustable, so you can pick only the parts you need and still get professional results.",
    },
    {
      question: "Do you work with new authors?",
      answer:
        "Yes, we love working with first-time authors and guiding them through each stage so the experience feels exciting, not overwhelming.",
    },
    {
      question: "Can my book be printed and sold as an ebook?",
      answer:
        "Yes, we prepare your files for both print and digital platforms so that you can reach readers regardless of how they want to read.",
    },
  ];

  const hero = {
    accents: ["Book", "Blindly Trust."],
    eyebrow: "Book Publishing Company",
    title: "Professional",
    highlight: "Book Publishing Services in USA That You Can Blindly Trust.",
    points: [
      "Complete writing, editing and publishing support",
      "Publish on Amazon, Barnes & Noble, Apple Books & more",
      "Genre-focused strategies to attract the right readers",
      "Marketing and distribution plans for greater reach",
    ],
    background: "/more-services-page-assets/bookpublishing-page-assets/hero-section/4.webp",
  };

  const statement = {
    image: StatementImage,
    imageAlt: "Book publishing mockup: a stack of hardcover books",
    cta: "Publish My Book",
    badge: "Got a brilliant idea but no time to pen it down? We've got your back.",
    heading: "The Top Book Editing and Publishing Services in the USA - A Team Who Cares About You.",
    subheading: "If you have a story to share with the world, then you have come to the right place",
    body: (
      <>
        If you are someone who loves writing stories or already have one
        but don’t know how to bring it to the readers’ attention, then our
        book publishing services <Link href="/"> at Nexell </Link> are
        just what you need. We make the process exciting and stress-free
        for you. We believe that publishing is more than just printing
        pages. It’s about bringing your vision out in the world with care
        and precision. Our team is at your disposal to guide you through
        every step, whether you need full-scale book editing and
        publishing services or just a reliable book publisher to handle
        the technical side. We will make sure that every detail aligns
        with the style of your book and your goals, be it refining your
        manuscript <Link href="/book-formatting"> to formatting, </Link>{" "}
        <Link href="/book-cover-design"> cover design, </Link> or
        distribution.
      </>
    ),
  };

  const feature = {
    image: FeatureImage,
    imageAlt: "book publishing services in usa",
    badge: "Book Publisher in USA",
    heading: "Trusted",
    highlight: " Book Publishing Services Near Me",
    paragraphs: [
      "We are not just one of the good book publishing companies. We have worked hard, and that too with the right strategy at the right time, to become the best in the business. Our process is straightforward and transparent, centered around your vision.",
      <>
        Our book publishing services USA cover all the stages, like
        refining <Link href="/proofreading"> your draft, </Link> designing perfect layouts,
        creating catchy covers, and managing the distribution on platforms
        like Amazon, Kobo, Apple Books, and more.
      </>,
      "Working with Nexell is like teaming up with the pro publishers who understand creative storytelling and the publishing market as well. We are here to help you take the lead in the industry without struggle and also to make sure that your book meets the high standards and stands out in the market.",
    ],
  };

  const workflow = {
    heading: "We are Not an Agency",
    highlight: "We are Your Reliable Partners",
    intro: "Trusting someone else to work on something close to you is personal and challenging. And we do get that. We treat your project with the same dedication that we would give to our own, whether you are realising your first novel or the tenth. Our objective is to streamline the process and help you make informed choices about your book’s future.",
    steps,
  };

  // Draft package copy: confirm names and inclusions with the client before launch.
  const packages = {
    title: "Our Publishing",
    subtitle: "Every book is different, so every quote is tailored to yours. Pick the level of support you need and we’ll price it for your project.",
    plans: [
      {
        name: "Essential Publishing",
        features: ["Manuscript review", "Print and ebook formatting", "Publishing platform setup"],
      },
      {
        name: "Complete Publishing",
        popular: true,
        features: ["Everything in Essential", "Editing and proofreading", "Cover design"],
      },
      {
        name: "Publish and Promote",
        features: ["Everything in Complete", "Wide distribution", "Marketing and promotion"],
      },
    ],
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "If this is your first book, then definitely the process can feel overwhelming. Here is what other writers ask before they start working with us. We have already answered them, so you don’t have to make extra effort. ",
    image: FaqImage,
    items: faqItems,
  };

  const contact = {
    title: "Let’s Get",
    highlight: "Your Book Out There",
    description: "Publishing should be exciting, not stressful. Let’s take the next step together and make sure your book gets the release it deserves.",
    note: "We are happy to assist you if you have any queries to get started. Reach out to us today and let’s discuss your plan.",
  };

  return (
    <StudioServicePage
      service="Book Publishing"
      meta={{
        title: "Book Publishing Services USA | Amazon & Beyond | Nexell",
        description: "Self-publish your book on Amazon, Kobo, Apple Books & more with expert guidance. We handle formatting, cover design & distribution. Start publishing your book today.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      process={workflow}
      packages={packages}
      faq={faq}
      contact={contact}
    />
  );
}
