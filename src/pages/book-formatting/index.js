import EditingPage from "@/components/editing/EditingPage";
import ShowcaseImage from "../../../public/bookformatting-page-assets/section-four/23.webp";
import FaqImage from "../../../public/bookformatting-page-assets/hero-section/22.webp";
import Link from "next/link";

export default function BookFormattingPage() {
  const faqs = [
    {
      question: "Can you format both print books and ebooks?",
      answer:
        "Yes, we do both. Your book will be properly styled and aligned for digital reading and print publishing.",
    },
    {
      question: "What file types do you accept?",
      answer:
        "We usually work with Word or PDF files, but if your manuscript is in a different format, we can still help. Just send it over.",
    },
    {
      question: "Do you offer cover design too?",
      answer:
        "Yes, we do. From formatting to cover design, we take care of everything you need to get your book ready for publishing.",
    },
    {
      question: "How long does formatting take?",
      answer:
        "Most books are formatted within one to two weeks. If your project is longer or more complex, we’ll give you a clear timeline upfront.",
    },
    {
      question: "Can you handle different types of books?",
      answer:
        "Absolutely. Whether it’s fiction, nonfiction, poetry, or children’s books — we format it all with care and attention to detail.",
    },
  ];

  const testimonials = [
    {
      text: "Nexell made my book look like it belonged on a shelf at Barnes & Noble. They handled everything with care and delivered exactly what I hoped for.",
      name: "Emily Harper",
    },
    {
      text: "Working with Nexell felt personal like they actually understood my story. Their formatting work gave my manuscript a clean, professional finish.",
      name: "Daniel Rhodes",
    },
    {
      text: "Nexell turned my rough draft into a polished book ready for print and digital. They guided me through every step and made the whole process simple.",
      name: "Sofia Lane",
    },
  ];

  const hero = {
    tagline: "Your Go-to Book Formatter",
    heading: "Our Professional",
    highlight: " Book Formatting Services ",
    subheading: " to Turn Your Manuscript into a Perfection",
    description: "Your story has been written, and now it’s time to make sure that it looks perfect on the pages. Our book formatting services handle all the details so your manuscript becomes easy to read. We take care of the technical side from page breaks to fonts while you focus on sharing your message.",
    accent: "Formatting",
    background: "/bookformatting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Professional",
    highlight: " Book Formatting Services USA ",
    paragraphs: [
      "Preparing your book for print or digital release is not easy. Our professional book formatting services help your manuscript look polished and professional.",
      " We carefully review every page to ensure consistent margins, spacing, and fonts, so that your readers can enjoy your story without distraction.",
    ],
  };

  const serviceDetail = {
    tagline: "Seamless Book Edits",
    heading: "Work With a Dedicated ",
    highlight: " Book Formatter ",
    description: (
      <>
        {" "}
        Our book formatter team knows that books come in many forms and
        sizes. We customize layouts for novels,{" "}
        <Link href="/non-fiction-writing"> nonfiction, </Link> memoirs, and more. You won’t
        get generic templates here, only formats that are made to fit your
        special book.
      </>
    ),
  };

  const specialty = {
    title: "Why Choose Our",
    highlight: " Book Formatting Services",
    description: "No matter where you live, our team provides personal support and clear communication. We are ready to format your book wherever you are in the USA. Trust us to be your partner in this, and let us prove ourselves to be the best.",
  };

  const included = {
    tagline: "Work With Us Anywhere",
    heading: "",
    highlight: " Book Formatting Services Near me",
    description: "Our team listens to you and understands what exactly you’re looking for. We don’t stop until you’re satisfied with the final result.",
    listItems: [
      "Personalized layouts to match your book’s style and length",
      "Careful attention to margins, page numbers, and headings",
      "Files prepared to meet printer and ebook requirements",
      "Regular updates and open communication",
      "Formatting for print and digital editions",
    ],
    bottomText: "We focus on the small details that make a big difference to your readers.",
  };

  const plans = [
    {
      name: "Ebook Formatting",
      features: [
        "Kindle and EPUB files",
        "Clickable table of contents",
        "Reflowable layout",
      ],
    },
    {
      name: "Print Formatting",
      popular: true,
      features: [
        "Print-ready PDF",
        "Trim size and margins",
        "Headers and page numbers",
      ],
    },
    {
      name: "Print + Ebook",
      features: [
        "Everything in both packages",
        "Matching style across formats",
        "Upload-ready files",
      ],
    },
  ];

  const contact = {
    title: "Ready to",
    highlightedText: "Format Your Book?",
    description: "Send us your manuscript and let our professional book formatting services give it the class it deserves. At Nexell, we make sure that your book looks consistent and reader-friendly.",
  };

  return (
    <EditingPage
      meta={{
        title: "Your trusted Book Formatting Services in the USA",
        description: "The book is written, but it needs to be presented without errors. Our book formatting services offer fast turnaround and full support every step of the way.",
      }}
      serviceName="Book Formatting"
      expertLine="Every Print and Ebook Layout."
      showcaseImage={ShowcaseImage}
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Professionally formatted book interior pages" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
