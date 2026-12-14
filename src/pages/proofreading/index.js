import EditingPage from "@/components/editing/EditingPage";
import ShowcaseImage from "../../../public/proofreading-page-assets/section-four/19.png";
import FaqImage from "../../../public/bookediting-page-assets/faq-and-review-section/feather-img.png";
import Link from "next/link";

export default function ProofreadingPage() {
  const faqs = [
    {
      question: "Is proofreading different from editing?",
      answer:
        "Yes. Editing digs into structure and meaning. Proofreading checks for accuracy—spelling, typos, grammar, and layout. We offer both, but this service focuses on proofreading.",
    },
    {
      question: "How soon can I get my manuscript back?",
      answer:
        "Most projects take under two weeks. We’ll look at your word count and send a clear timeline upfront.",
    },
    {
      question: "Do I get to see all the changes?",
      answer:
        "Always. You’ll receive two versions—one with edits tracked, one clean. Nothing gets changed behind your back.",
    },
    {
      question: "Can I ask for specific areas to be checked?",
      answer:
        "Of course. Just tell us what’s bothering you—wordiness, overuse, punctuation—and we’ll keep an eye on it.",
    },
    {
      question: "Will you protect my manuscript?",
      answer:
        "Yes. We don’t share, reuse, or store client content after delivery. What you send stays between us.",
    },
  ];

  const testimonials = [
    {
      text: "The review felt personal. They didn’t just fix commas—they saw what I was trying to say and helped me say it better.",
      name: "Jordan F., Short Story Author",
    },
    {
      text: "I have read it ten times and still miss things. Nexell spotted them fast and explained every change clearly.",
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
    description: "A single mistake can break focus. At Nexell, we offer honest, detail-driven proofreading so your words read clearly, flow naturally, and reflect your intent without distraction.",
    accent: "Proofreading",
    background: "/proofreading-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "",
    highlight: " Affordable Proofreading Services ",
    paragraphs: [
      "No writer sees every error. That’s normal. What matters is having someone who can. Our proofreading services USA give your manuscript a fresh review—catching those last typos, spacing slips, and rough spots that spellcheck often misses.",
      <>
        {" "}
        Whether you’re{" "}
        <Link href="/book-publishing"> self-publishing, </Link> sending
        work to an agent, or preparing a document for print, we’re here to
        help you present it with confidence.
      </>,
    ],
  };

  const serviceDetail = {
    tagline: "Historical Nonfiction",
    heading: (
      <>
        Proofreading and{" "}
        <Link href="/book-editing"> Editing Services </Link>
      </>
    ),
    highlight: " That Focus on What Matters ",
    description: (
      <>
        You write with intention. We help you protect that. Our
        proofreading and{" "}
        <Link href="/book-editing"> editing services </Link> cover the
        essentials—punctuation, sentence clarity, grammar—but we also
        notice tone shifts, inconsistencies, and small things that could
        trip up a reader. Every page gets careful attention from someone
        who understands how to polish without overstepping your voice.{" "}
      </>
    ),
  };

  const specialty = {
    title: "Why Choose Our Professional",
    highlight: " Book Proofreading Services USA",
    description: "Your manuscript isn’t just text—it’s your work, your effort, and your story. Our book proofreading services are designed to support that. We won’t flatten your writing or apply a generic style. Instead, we read your book the way a reader would—and we make sure every page holds up.",
  };

  const included = {
    tagline: "Proofreading Services Near Me",
    heading: "What’s Included in Our",
    highlight: " Proofreading Services",
    description: (
      <>
        {" "}
        Working <Link href="/"> with Nexell </Link> means teaming up with editors who value your
        vision. Every change we suggest has a reason, and every edit is
        made with your approval.{" "}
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
    bottomText: "Looking for proofreading services near me? You don’t have to be local—we have authors nationwide and they stay in touch throughout the process.",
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
    description: "It’s your work—but you don’t have to finish it alone. Let’s give your writing the polish it deserves, so you can share it without second-guessing a single sentence.",
  };

  return (
    <EditingPage
      meta={{
        title: "Proofreading Services USA | Nexell Book Writing",
        description: "Careful, word-by-word proofreading services USA, so your final draft reads exactly how you meant it. Start your edit today.",
      }}
      serviceName="Proofreading"
      expertLine="Every Page You Write."
      showcaseImage={ShowcaseImage}
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Ink quill feather" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
