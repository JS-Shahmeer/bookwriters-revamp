import StudioServicePage from "@/components/more-services/StudioServicePage";
import IntroBooks from "../../../public/more-services-page-assets/bookpublishing-page-assets/illustrations/publishing-intro-books.webp";
import ThreeSteps from "../../../public/more-services-page-assets/bookpublishing-page-assets/illustrations/publishing-three-steps.webp";
import BookSet from "../../../public/more-services-page-assets/bookpublishing-page-assets/illustrations/publishing-book-set.webp";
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
        "Our designers create a layout that suits your book’s genre and tone, so it is a pleasure to read.",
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
        "We prepare your digital and print files so they meet each platform’s requirements.",
    },
    {
      number: "05",
      title: "Distribution & Promotion",
      description:
        "We help get your book to readers through marketing and wide distribution channels.",
    },
  ];

  const faqItems = [
    {
      question: "What does the book publishing service include?",
      answer:
        "We can handle everything: editing your manuscript, designing the cover, formatting the pages and setting up sales channels so your book is ready for readers.",
    },
    {
      question: "How are you different from other book publishing companies?",
      answer:
        "We keep you involved at every step, with personal updates and advice, so you feel confident about how your book is taking shape.",
    },
    {
      question: "Do I have to use all your services?",
      answer:
        "No. Our book editing and publishing services are flexible, so you can choose only the parts you need.",
    },
    {
      question: "Do you work with new authors?",
      answer:
        "Yes. We enjoy working with first-time authors and guide them through each stage so it feels exciting rather than overwhelming.",
    },
    {
      question: "Can my book be printed and sold as an ebook?",
      answer:
        "Yes. We prepare files for both print and digital platforms, so readers can choose how they read.",
    },
  ];

  const hero = {
    accents: ["Book", "Rely On."],
    eyebrow: "Book Publishing Company",
    title: "Professional",
    highlight: "Book Publishing Services in the USA You Can Rely On.",
    points: [
      "Complete writing, editing and publishing support",
      "Publish on Amazon, Barnes & Noble, Apple Books & more",
      "Genre-focused strategies to attract the right readers",
      "Marketing and distribution plans for greater reach",
    ],
    background: "/more-services-page-assets/bookpublishing-page-assets/hero-section/4.webp",
  };

  const statement = {
    image: IntroBooks,
    wideImage: true,
    imageAlt: "Published books in hardcover and paperback beside a shipping box",
    cta: "Publish My Book",
    badge: "Manuscript finished but not sure what comes next? We've got your back.",
    heading: "Book Editing and Publishing Services in the USA from a Team That Cares.",
    subheading: "If you have a story to share with the world, you have come to the right place",
    body: (
      <>
        You have a manuscript, or a story in progress, and want it in readers’ hands. Our book publishing services <Link href="/"> at Inkspire </Link> are here to help. Publishing is more than printing pages. It is about bringing your vision into the world with care. We guide you through each step, whether you need complete editing and publishing support or a reliable partner for the technical side. Whether you are self-publishing on Amazon or approaching traditional publishers, we explain your options in plain language. We make sure every detail fits your book and your goals, from refining your manuscript <Link href="/book-formatting"> to formatting, </Link>{" "}
        <Link href="/book-cover-design"> cover design, </Link> or
        distribution.
      </>
    ),
  };

  const feature = {
    image: BookSet,
    wideImage: true,
    imageAlt: "Book publishing services in the USA",
    badge: "Book Publisher in USA",
    heading: "Trusted",
    highlight: " Book Publishing Services Near Me",
    paragraphs: [
      "Publishing can feel complicated, so we keep it straightforward and transparent. We plan each step around your goals, your genre and your readers, and explain your options before you decide.",
      <>
        Our book publishing services cover every stage, from refining <Link href="/proofreading"> your draft, </Link> designing the interior and cover, and setting up distribution on platforms such as Amazon, Kobo and Apple Books.
      </>,
      "Working with Inkspire means having a publishing team that understands both storytelling and the book market. We help you make informed choices and prepare a book that meets platform standards and looks ready for the shelf.",
    ],
  };

  const workflow = {
    heading: "More Than an Agency,",
    highlight: "We are Your Reliable Partners",
    intro: "Handing something this personal to someone else is not easy, and we understand that. We treat your project with care, whether it is your first book or your tenth. We simplify the process and help you make informed choices about your book’s future.",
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
    description: "If this is your first book, the process can feel like a lot. Here are the questions authors ask us most before getting started. ",
    items: faqItems,
  };

  const contact = {
    title: "Let’s Get",
    highlight: "Your Book Out There",
    description: "Publishing should be exciting, not stressful. Let’s plan the next step together and give your book the release it deserves.",
    note: "Have a question before you start? Reach out today and let’s talk through your plan.",
  };

  return (
    <StudioServicePage
      service="Book Publishing"
      meta={{
        title: "Book Publishing Services USA | Amazon & More | Inkspire",
        description: "Our book publishing services help you self-publish on Amazon, Kobo, Apple Books and more, with editing, formatting, cover design and distribution.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      whyImage={ThreeSteps}
      why={{
        title: "Published With",
        accent: "Your Goals",
        text: "Publishing works best when it fits your book. We talk through your goals, readers and budget, explain your options in plain language and handle the technical steps with you, from final files to online store listings.",
      }}
      process={workflow}
      packages={packages}
      faq={faq}
      contact={contact}
    />
  );
}
