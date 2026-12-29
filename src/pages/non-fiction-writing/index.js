import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/nonfiction-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/nonfiction-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/nonfiction-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function NonFictionWritingPage() {
  const intro = {
    title: "Non-Fiction Books That Read Like a Conversation",
    subtitle: "Creative Non-Fiction Ghostwriting That Makes a Difference",
    description:
      "Our non-fiction book writers turn raw ideas into books that inform, inspire and make sense. Whether you are teaching, reflecting or sharing expertise, we shape the structure, language and logic so readers stay with you. We work with professionals, educators, business leaders and everyday people with remarkable experiences. Wherever you are starting, we help you tell it in a way that feels grounded and personal, without overcomplicating things.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Non-fiction writing services",
  };

  const hiringProcess = {
    leftTagline: "Hire a Non-Fiction Ghostwriter You Can Rely On",
    leftTitle: "Inkspire Non-Fiction Writing",
    leftDescription: (
      <>
        Get full writing support without the stress. Our non-
        <Link href="/fiction-writing">fiction ghostwriter </Link>
        handles the heavy lifting. You bring the idea, and we help build the book.{" "}
      </>
    ),
    leftDescription2: (
      <>
        Hiring <Link href="/ghost-writing-services"> a ghostwriter </Link> from us means you can have your book fully ghostwritten, keep the rights and put your name on the cover.
      </>
    ),
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Your Expertise, Transformed </span>
        <br className="md:block hidden" /> Into a Powerful Non-Fiction Book
      </>
    ),
    rightPara: (
      <>
        <span>Your insights become a well-structured manuscript, written in your voice and grounded in accuracy.</span>
      </>
    ),
    steps: [
      "We listen to your ideas, research the subject and build a chapter-by-chapter outline before we write a word.",
      "Your book should sound like you, so we match your tone, whether it is casual, formal, reflective or instructional.",
      "Accuracy matters. We check the information in your book so your message stays credible.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Non-Fiction Writers",
    title: (
      <>
        Non-Fiction Books Written with Clarity
        <span className="text-sage"> on a Clear Schedule </span> That Keeps Your Project Stress-Free.
      </>
    ),
    description: (
      <>
        Our non-fiction ghostwriters structure your material so it lands with readers, whether you are writing a memoir, a guide or a <Link href="/business-book-writing"> business book. </Link>
      </>
    ),
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "New research or a new angle? We will update sections and whole chapters until the book says what you mean.",
      },
      {
        title: "Clear Book Design",
        description:
          "Our designers plan a cover and layout that make your subject easy to recognize and your ideas easy to follow.",
      },
      {
        title: "Research-Minded Writers",
        description:
          "We pair you with a writer who can handle sources, interviews and complex ideas, then explain them in plain language.",
      },
    ],
  };

  const features = {
    title: (
      <>
        What Happens When <span className="text-sage"> We Write Together</span>
      </>
    ),
    description:
      "As your non-fiction book writing company, we work with you from the first idea to the finished manuscript. Tell us about your idea and see what our team can do.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Clear Communication",
        description:
          "No hidden steps or confusing processes. We explain everything before we begin and stay in touch throughout.",
      },
      {
        icon: Icon2,
        title: "Structured and Flexible",
        description:
          "We work around your schedule and feedback style with a writing plan that is easy to follow and adjust.",
      },
      {
        icon: Icon3,
        title: "No Filler. Just Substance.",
        description:
          "We cut the fluff and focus on value. Each section earns its place, without recycled ideas or tired phrases.",
      },
      {
        icon: Icon4,
        title: "Lasting Results",
        description:
          "It is all yours when we finish. We write for lasting value, whether you self-publish, query agents or use your book in your field.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my non-fiction book for me?",
      answer:
        "Yes. That is what we do. You bring the knowledge or story, and we turn it into a finished book with your name on it.",
    },
    {
      question: "How do I know the writer will understand my topic?",
      answer:
        "We pair you with a non-fiction ghostwriter who has experience with or knowledge of your subject.",
    },
    {
      question: "Will I be involved in the writing process?",
      answer:
        "Yes. We keep you in the loop, share drafts regularly and revise them based on your feedback.",
    },
    {
      question: "Can you help me with publishing too?",
      answer:
        "Yes. We can help you self-publish or prepare your manuscript for traditional submission.",
    },
    {
      question: "Will you keep my content confidential?",
      answer:
        "Yes. Your material stays confidential, and you keep full ownership of your book and ideas.",
    },
    {
      question: "What if I don’t like the first draft?",
      answer:
        "That is what revisions are for. We will keep working on it with you until it feels right.",
    },
    {
      question: "Can you take my notes and turn them into a book?",
      answer:
        "Yes. We have worked from outlines, journal entries, recordings and even scribbled notes, so send us what you have.",
    },
    {
      question: "What formats do you deliver in?",
      answer:
        "We deliver final drafts in Word and PDF. We can also format your book for Kindle or print on request.",
    },
    {
      question: "How long does it take to write a non-fiction book?",
      answer:
        "Most projects take about 4 to 6 months, depending on length and complexity.",
    },
  ];

  const testimonials = [
    {
      text: "Didn’t think I’d ever write a book, but Inkspire made it simple. Their non-fiction ghostwriter actually cared about my topic, and it felt like a real collaboration.",
      name: "Lucas D.",
    },
    {
      text: "I sent a mess of voice notes and notes from my journal. Inkspire turned it into a book I’m proud to have my name on.",
      name: "Nia B.",
    },
    {
      text: "They respected my voice, cleaned up the structure, and gave advice that actually made it stronger. Loved the experience.",
      name: "Kevin R.",
    },
    {
      text: "Honestly, I’d been stuck for years. Inkspire’s team gave me momentum and helped me finish what I started.",
      name: "Sarah T.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Hire Non-Fiction Book Writing Services in the USA ",
    highlightedText: " and Turn What You Know into a Book.",
    description: (
      <>
        Good non-fiction feels honest, thoughtful and real. At <Link href="/"> Inkspire </Link>, we help people who have something worth saying but want support putting it into words. From memoirs and how-to guides to subject-driven books, our non-fiction ghostwriters help you write what matters. Our non-fiction book writing services cover the research, the structure and every chapter, so you can stay focused on what you know best.
      </>
    ),
    bookCover: { title: "Non-Fiction", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Let’s Write",
    highlightedText: "Something That Matters",
    description: "Tell us your idea, your subject or your story, and we will take it from there. No pressure and no confusion, just honest help from people who write books.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Non-Fiction Book Writing Services USA | Inkspire",
        description: "Turn your knowledge and experience into a clear book. Our non-fiction book writing services pair you with a ghostwriter who writes in your voice. Free quote.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
