import EditingPage from "@/components/editing/EditingPage";
import Link from "next/link";
import ThreeSteps from "../../../public/proofreading-page-assets/illustrations/proofreading-three-steps.webp";
import ProofDesk from "../../../public/proofreading-page-assets/illustrations/proofreading-desk.webp";
import FormBooks from "../../../public/proofreading-page-assets/illustrations/proofreading-form-books.webp";

export default function ProofreadingPage() {
  const faqs = [
    {
      question: "Is proofreading different from editing?",
      answer:
        "Yes. Editing looks at structure and meaning. Proofreading checks accuracy, including spelling, typos, grammar and layout. We offer both, and this service focuses on proofreading.",
    },
    {
      question: "How soon can I get my manuscript back?",
      answer:
        "Most projects take under two weeks. We check your word count and send a clear timeline up front.",
    },
    {
      question: "Do I get to see all the changes?",
      answer:
        "Always. You receive two versions, one with tracked changes and one clean copy, so nothing changes without your knowledge.",
    },
    {
      question: "Can I ask for specific areas to be checked?",
      answer:
        "Of course. Tell us what concerns you, such as wordiness, repetition or punctuation, and we will watch for it.",
    },
    {
      question: "Will you protect my manuscript?",
      answer:
        "Yes. We don’t share or reuse your content, and what you send stays between us.",
    },
  ];

  const testimonials = [
    {
      text: "The review felt personal. They didn’t just fix commas—they saw what I was trying to say and helped me say it better.",
      name: "Jordan F., Short Story Author",
    },
    {
      text: "I have read it ten times and still miss things. Inkspire spotted them fast and explained every change clearly.",
      name: "Allie M., Small Press Author",
    },
    {
      text: "Professional and respectful. They handled my nonfiction draft with care and gave me confidence to move forward.",
      name: "Kareem T., First-Time Author",
    },
  ];

  const hero = {
    tagline: "Say It Right the First Time",
    heading: "Professional",
    highlight: " Proofreading Services USA ",
    subheading: " No Missed Details",
    description: "A single mistake can break a reader’s focus. Our detail-driven book proofreading helps your words read clearly, flow naturally and say exactly what you mean.",
    accent: "Proofreading",
    background: "/proofreading-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "",
    highlight: " Affordable Proofreading Services ",
    paragraphs: [
      "No writer catches every error, and that is normal. A fresh pair of eyes helps. Our proofreading services in the USA catch the last typos, spacing slips and rough spots that spellcheck often misses.",
      <>
        {" "}
        Whether you’re{" "}
        <Link href="/book-publishing"> self-publishing, </Link> sending work to an agent or preparing a document for print, we help you present it with confidence.
      </>,
    ],
  };

  const serviceDetail = {
    tagline: "Proofreading Services",
    heading: (
      <>
        Proofreading and{" "}
        <Link href="/book-editing"> Editing Services </Link>
      </>
    ),
    highlight: " That Focus on What Matters ",
    description: (
      <>
        You write with intention, and we help you protect it. Our proofreading and{" "}
        <Link href="/book-editing"> editing services </Link> cover punctuation, grammar and sentence clarity. We also notice tone shifts, inconsistencies and small details that could trip up a reader. Each page gets careful attention, without changing your voice.{" "}
      </>
    ),
  };

  const specialty = {
    title: "Why Choose Our Professional",
    highlight: " Book Proofreading Services USA",
    description: "Your manuscript is your work, your effort and your story. We don’t flatten your writing or force a generic style. We read your book the way a reader would and make sure every page holds up.",
  };

  const included = {
    tagline: "Proofreading Services Near Me",
    heading: "What’s Included in Our",
    highlight: " Proofreading Services",
    description: (
      <>
        {" "}
        Working <Link href="/"> with Inkspire </Link> means working with editors who respect your vision. Every suggestion has a reason, and every change needs your approval.{" "}
      </>
    ),
    listItems: [
      "Corrections for grammar, punctuation, and spelling",
      "Read-throughs focused on flow and phrasing",
      "Suggestions in margin notes (you decide what stays)",
      "Format consistency across pages",
      "Tone and word choice alignment",
      "Personal support from a real proofreader",
    ],
    bottomText: "Looking for proofreading services near me? You don’t need to be local. We work with authors across the country and stay in touch throughout.",
  };

  const plans = [
    {
      name: "Basic Proofread",
      features: [
        "Spelling and grammar fixes",
        "Punctuation corrections",
        "Tracked changes",
      ],
    },
    {
      name: "Standard Proofread",
      popular: true,
      features: [
        "Everything in Basic",
        "Consistency and style checks",
        "Margin comments",
      ],
    },
    {
      name: "Premium Proofread",
      features: [
        "Everything in Standard",
        "A second full proofreading pass",
        "Final pre-print review",
      ],
    },
  ];

  const contact = {
    title: "Let’s Proofread",
    highlightedText: "Your Book Together",
    description: "It is your work, but you don’t have to finish it alone. Let us give your writing a careful final check, so you can share it with confidence.",
    image: FormBooks,
  };

  return (
    <EditingPage
      meta={{
        title: "Proofreading Services in the USA | Inkspire Publisher",
        description: "Careful book proofreading services for manuscripts and finished books. We catch spelling, grammar, punctuation and layout errors and show you every change.",
      }}
      serviceName="Proofreading"
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
      serviceImages={[ThreeSteps, ProofDesk]}
    />
  );
}
