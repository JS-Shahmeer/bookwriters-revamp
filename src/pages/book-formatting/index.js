import EditingPage from "@/components/editing/EditingPage";
import Link from "next/link";
import ThreeSteps from "../../../public/bookformatting-page-assets/illustrations/formatting-three-steps.webp";
import FormattingGuide from "../../../public/bookformatting-page-assets/illustrations/formatting-guide-set.webp";
import FormBooks from "../../../public/bookformatting-page-assets/illustrations/formatting-form-books.webp";

export default function BookFormattingPage() {
  const faqs = [
    {
      question: "Can you format both print books and ebooks?",
      answer:
        "Yes. We style and align your book for both digital reading and print.",
    },
    {
      question: "What file types do you accept?",
      answer:
        "We usually work with Word or PDF files. If your manuscript is in another format, send it over and we will help.",
    },
    {
      question: "Do you offer cover design too?",
      answer:
        "Yes. From formatting to cover design, we can help you get your book ready to publish.",
    },
    {
      question: "How long does formatting take?",
      answer:
        "Most books are formatted within one to two weeks. For longer or more complex projects, we share a timeline up front.",
    },
    {
      question: "Can you handle different types of books?",
      answer:
        "Yes. Fiction, nonfiction, poetry or children’s books, we format each with care and attention to detail.",
    },
  ];

  const testimonials = [
    {
      text: "Inkspire made my book look like it belonged on a shelf at Barnes & Noble. They handled everything with care and delivered exactly what I hoped for.",
      name: "Emily Harper",
    },
    {
      text: "Working with Inkspire felt personal like they actually understood my story. Their formatting work gave my manuscript a clean, professional finish.",
      name: "Daniel Rhodes",
    },
    {
      text: "Inkspire turned my rough draft into a polished book ready for print and digital. They guided me through every step and made the whole process simple.",
      name: "Sofia Lane",
    },
  ];

  const hero = {
    tagline: "Your Go-to Book Formatter",
    heading: "Our Professional",
    highlight: " Book Formatting Services ",
    subheading: " to Make Your Manuscript Shine",
    description: "Your story is written. Now it needs to look right on the page. Our book formatting services handle page breaks, fonts and the technical details of print and ebook formatting, so your manuscript is easy to read and you can focus on your message.",
    accent: "Formatting",
    background: "/bookformatting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Professional",
    highlight: " Book Formatting Services USA ",
    paragraphs: [
      "Preparing a book for print or digital release takes care. Our professional book formatting services give your manuscript a clean, polished look, whether you need a print interior or Kindle formatting for an ebook.",
      " We review every page for consistent margins, spacing and fonts, so readers can enjoy your story without distraction.",
    ],
  };

  const serviceDetail = {
    tagline: "Layouts That Fit",
    heading: "Work With a Dedicated ",
    highlight: " Book Formatter ",
    description: (
      <>
        {" "}
        Books come in many shapes and sizes. Our book formatters customize layouts for novels,{" "}
        <Link href="/non-fiction-writing"> nonfiction, </Link> memoirs and more. No generic templates, just formats made to fit your book.
      </>
    ),
  };

  const specialty = {
    title: "Why Choose Our",
    highlight: " Book Formatting Services",
    description: "Wherever you are in the USA, you get personal support and clear communication from start to finish. Send us your manuscript and we will help you get it ready for readers.",
  };

  const included = {
    tagline: "Work With Us Anywhere",
    heading: "",
    highlight: " Book Formatting Services Near me",
    description: "We listen to what you need and keep refining until you are happy with the final result.",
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
    description: "Send us your manuscript, and our book formatting services will give it a consistent, reader-friendly layout for print and ebook.",
    image: FormBooks,
  };

  return (
    <EditingPage
      meta={{
        title: "Book Formatting Services in the USA | Print & Ebook",
        description: "Professional book formatting services for print and ebook, including Kindle formatting. Clean interiors, consistent styling and upload-ready files.",
      }}
      serviceName="Book Formatting"
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
      serviceImages={[ThreeSteps, FormattingGuide]}
    />
  );
}
