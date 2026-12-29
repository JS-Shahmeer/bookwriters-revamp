import EditingPage from "@/components/editing/EditingPage";
import Link from "next/link";
import ThreeSteps from "../../../public/bookediting-page-assets/illustrations/editing-three-steps.webp";
import QuietDraftBooks from "../../../public/bookediting-page-assets/illustrations/editing-specialized-books.webp";
import FormBooks from "../../../public/bookediting-page-assets/illustrations/editing-form-books.webp";

export default function BookEditingPage() {
  const faqs = [
    {
      question: "What’s the difference between proofreading and editing?",
      answer:
        "Proofreading checks surface issues such as spelling, grammar and punctuation. Editing goes deeper, improving sentence structure, flow and clarity. We offer both, depending on what your manuscript needs.",
    },
    {
      question: "How long does the editing process take?",
      answer:
        "It depends on your manuscript’s length and the type of edit. Most projects are completed within 7 to 14 business days, and we share a schedule before we begin.",
    },
    {
      question: "Will you change my writing style?",
      answer:
        "No. Our editors keep your voice while improving readability and structure, so your message still sounds like you.",
    },
    {
      question: "Do I get to review the changes?",
      answer:
        "Yes. We provide tracked changes and comments throughout, and you decide what stays and what goes.",
    },
    {
      question: "Are my files safe with Inkspire?",
      answer:
        "Yes. We treat your work as confidential and never share or publish it without your consent.",
    },
  ];

  const testimonials = [
    {
      text: "I thought my book was ready until I saw what Inkspire’s editors did with it. Night and day difference. They brought out the best in every chapter.",
      name: "Emily R., Fiction Author",
    },
    {
      text: "The edits were thoughtful, respectful, and spot-on. I never felt like I lost control of my work.",
      name: "Dan T., Business Book Author",
    },
    {
      text: "Highly professional team. Quick turnaround, clear communication, and outstanding results.",
      name: "Aisha M., Memoir Writer",
    },
  ];

  const hero = {
    tagline: "Turn Your Draft into a Polished Book",
    heading: "Professional Book Editing",
    highlight: " Services USA ",
    subheading: "Free Consultation.",
    description: "Every great book begins with a great idea, and editing helps it shine. Send us your manuscript, and our professional book editors will tighten and polish it for readers and publishers.",
    accent: "Services",
    background: "/bookediting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Get Expert",
    highlight: " Editing Services for Your Book ",
    paragraphs: [
      <>
        <Link href="/"> Writing a book </Link> is a big achievement, and finishing the manuscript is only the start. To keep readers engaged, your writing needs to be clear, consistent and free of errors. That is where professional book editing helps.
      </>,
      <>
        We work with authors across the country to turn rough manuscripts <Link href="/book-publishing"> into publication</Link>
        -ready books. From sentence flow{" "}
        <Link href="/book-formatting"> to formatting, </Link> we make sure your story reads the way you imagined it.
      </>,
    ],
  };

  const serviceDetail = {
    tagline: (
      <>
        {" "}
        Fiction and <Link href="/non-fiction-writing">
          {" "}
          Nonfiction{" "}
        </Link>{" "}
      </>
    ),
    heading: "Professional Book Editing Services",
    highlight: " That Let Your Words Shine ",
    description: (
      <>
        {" "}
        One small mistake can pull a reader out of your story. Our book editing services go beyond the basics. From developmental editing for structure to line editing for style, we review your manuscript line by line to improve clarity, fix inconsistencies and make it easier to read. Every edit suits your voice, genre and goals, whether you are publishing fiction,{" "}
        <Link href="/non-fiction-writing"> nonfiction, </Link> or academic
        work.
      </>
    ),
  };

  const specialty = {
    title: "Specialized",
    highlight: " Book Editing and Formatting Services for Every Genre",
    description: "Our manuscript editing and book editing services in the USA match your subject and audience, whether you are working on a historical novel, a business guide or a memoir. Our editors do more than find errors. They consider context, pacing and what readers in your genre expect, so your meaning comes through.",
  };

  const included = {
    tagline: "Professional Book Editors",
    heading: "What’s Included in Our",
    highlight: " Book Editing Services",
    description: "Working with Inkspire means working with editors who respect your vision. Every suggestion has a reason, and every change needs your approval.",
    listItems: [
      "Spelling, grammar, and punctuation checks.",
      "Sentence restructuring for clarity and flow.",
      "Consistent style and tone throughout your manuscript.",
      "Line-by-line feedback and margin suggestions.",
      "Formatting adjustments for publisher guidelines.",
      "Attention tailored to your book’s needs.",
    ],
    bottomText: (
      <>
        {" "}
        You don’t need to search endlessly <Link href="/proofreading"> for proofreading </Link> services near me. Our editors work with you remotely, wherever you are in the country.{" "}
      </>
    ),
  };

  const plans = [
    {
      name: "Proofreading Pass",
      features: [
        "Spelling, grammar and punctuation",
        "Consistency checks",
        "Clean, publish-ready copy",
      ],
    },
    {
      name: "Line Editing",
      popular: true,
      features: [
        "Everything in Proofreading",
        "Sentence flow and clarity",
        "Line-by-line feedback",
      ],
    },
    {
      name: "Full Editing",
      features: [
        "Everything in Line Editing",
        "Structure and pacing review",
        "Formatting for publishers",
      ],
    },
  ];

  const contact = {
    image: FormBooks,
    title: "Ready to",
    highlightedText: "Get Your Book Edited?",
    description: "You have written the words. Now let’s make them count. Get in touch, and we will help your manuscript reach its full potential.",
  };

  return (
    <EditingPage
      meta={{
        title: "Professional Book Editing Services in the USA | Inkspire",
        description: "Professional book editing services for fiction and nonfiction, from developmental editing to line editing, with editors who keep your voice intact.",
      }}
      serviceName="Book Editing"
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
      serviceImages={[ThreeSteps, QuietDraftBooks]}
    />
  );
}
