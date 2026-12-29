import StudioServicePage from "@/components/more-services/StudioServicePage";
import IntroSet from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/illustrations/book-cover-intro-set.webp";
import ThreeSteps from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/illustrations/book-cover-three-steps.webp";
import ConceptDesk from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/illustrations/book-cover-concept-desk.webp";
import Link from "next/link";

export default function BookCoverDesignPage() {
  const steps = [
    {
      number: "01",
      title: "Story & Style Talk",
      description:
        "We learn about your book’s plot, tone and readers before we start on ideas.",
    },
    {
      number: "02",
      title: "Concept Sketches",
      description:
        "We create early mockups so that you can see different directions and pick the one you love.",
    },
    {
      number: "03",
      title: "Detailed Design",
      description:
        "Our designers develop your chosen concept with color, texture and typography.",
    },
    {
      number: "04",
      title: "Final Polish",
      description:
        "We prepare high-resolution files for both print and ebook platforms.",
    },
    {
      number: "05",
      title: "Delivery & Support",
      description:
        "We hand over your files and stay available for tweaks or future projects.",
    },
  ];

  const faqItems = [
    {
      question: "What makes a good book cover design?",
      answer:
        "A good cover grabs attention and reflects the book’s mood and genre. It should be clear, striking and hint at the story inside.",
    },
    {
      question: "How long does it take to design a book cover?",
      answer:
        "Most covers take about 2 to 3 weeks from concept to final files, including time for feedback and revisions.",
    },
    {
      question: "Can I use photos or images I already own for my cover?",
      answer:
        "Yes, if you have the rights to them. Share your images, and we will design around them.",
    },
    {
      question: "Should I design my own book cover?",
      answer:
        "Unless you have design experience, it is usually best to work with professionals who understand what sells books. A well-designed cover helps attract readers.",
    },
    {
      question: "How much does a professional book cover design cost?",
      answer:
        "Prices vary with complexity. Tell us about your project and we will give you a quote that fits your budget.",
    },
    {
      question: "Will I get the rights to my book cover?",
      answer:
        "Yes. Once the project is finished and paid for, the cover design is yours to use.",
    },
  ];

  const hero = {
    accents: ["Cover", "Your Genre"],
    eyebrow: "Creative Cover Designs",
    title: "Book Cover Design ",
    highlight: " That Draws Readers In, Made for Your Genre",
    points: [
      "Covers that readers want to pick up.",
      "Eye-catching art and thoughtful typography.",
      "A look that fits your genre and story.",
      "Files ready for print and digital.",
      "Designers who listen to you first.",
      "Full guidance from sketch to final file.",
    ],
    background: "/more-services-page-assets/bookcoverdesign-page-assets/section-one/section-one-bg--.webp",
  };

  const statement = {
    image: IntroSet,
    wideImage: true,
    imageAlt: "Book covers beside a design tablet, a stylus and colour swatches",
    cta: "Design My Cover",
    badge: "Finished the manuscript but stuck on the cover? We’ve got your back.",
    heading: "Custom Book Cover Design for the Book You Poured Your Heart Into. Your Decisions, Our Creativity",
    subheading: "Your cover is the first thing readers see, so we help you make it count.",
    body: `Your writing can be beautiful, but if the cover does not catch the eye, readers may never open the first page. Our book cover designers start with your story, your audience and the feeling you want to convey. We don’t pull templates off a shelf. We sketch, brainstorm and refine until the cover feels like an extension of your words, whether you want bold and modern or soft and timeless. `,
  };

  const feature = {
    image: ConceptDesk,
    wideImage: true,
    imageAlt: "Book cover design",
    badge: "Creativity that Stands Out",
    heading: "Professional Book Cover Design",
    highlight: " for Every Genre",
    paragraphs: [
      "Every book is different, so your cover should be too. Our custom book cover design avoids overused stock artwork. We combine imagery, carefully chosen fonts and colors that work with your theme.",
      <>
        From romance to thrillers,{" "}
        <Link href="/memoir-writing"> memoirs to </Link>{" "}
        <Link href="/business-book-writing"> business guides, </Link> we design covers that match the mood of the book and the tastes of its readers. Your cover will look as good on a bookstore shelf as it does on an{" "}
        <Link href="/ebook-writing-services"> ebook </Link> screen, because we prepare both print and digital formats.
      </>,
      <>
        <Link href="/ebook-cover-design"> Your cover </Link> should stand out whether someone is scrolling an online bookstore or browsing on a tablet. A book needs to look good everywhere readers find it, from store shelves to small phone screens.
      </>,
    ],
  };

  const workflow = {
    heading: "Why Choose Inkspire for Your",
    highlight: "Book Cover Design?",
    intro: "We look at what works in your genre so your cover appeals to the right readers at a glance. Then we add the details that make it yours.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "If this is your first book, the process can feel like a lot. Here are the questions authors ask us most about cover design. ",
    items: faqItems,
  };

  const contact = {
    title: "Let’s Make Your",
    highlight: " Book Cover Unforgettable",
    description: "Your cover is more than an image. It is the doorway to your story. Let us design one that sparks curiosity and invites readers in.",
    note: "We will create a cover that stands out and stays in readers’ minds.",
  };

  return (
    <StudioServicePage
      service="Book Cover Design"
      meta={{
        title: "Book Cover Design Services USA | Custom Book Covers",
        description: "Custom book cover design for every genre. Original concepts, clear typography and print and ebook files that help your book stand out.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      whyImage={ThreeSteps}
      why={{
        title: "Designed Around",
        accent: "Your Story",
        text: "A cover has a split second to say what a book is about. Our designers learn your genre, tone and audience first, then build concepts you can compare, question and refine until one feels right.",
      }}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
