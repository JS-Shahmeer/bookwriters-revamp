import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/hero-section/hero-right.webp";

export default function NonFictionWritingPage() {
  const intro = {
    title: "Non-Fiction Books That Read Like a Conversation",
    subtitle: "Creative non-fiction ghostwriter that truly makes a difference",
    description:
      "Our non-fiction book writers specialize in turning raw concepts into books that inform, inspire, or simply make sense. Whether you’re teaching, reflecting, or sharing expertise, we help shape the flow, language, and logic in ways that keep readers engaged. We don’t just write books. We help people create work that readers want to finish. We’ve worked with professionals, educators, industry leaders, and everyday individuals with extraordinary experiences. No matter where you’re starting, we’ll help you tell it in a way that feels grounded and personal without overcomplicating the process.",
    image: ImgRight,
    alt: "non fiction writing services",
  };

  const hiringProcess = {
    leftTagline: "Hire Non-Fiction Ghostwriter Who Knows the Deal",
    leftTitle: "Nexell Non-Fiction Writing",
    leftDescription: (
      <>
        Get full writing help without the stress. Our non-
        <Link href="/fiction-writing">fiction ghostwriter </Link>
        handles the heavy lifting. You bring the idea, we build the book.{" "}
      </>
    ),
    leftDescription2: (
      <>
        Hiring <Link href="/ghost-writing-services"> a ghostwriter </Link> from us means
        that your book will be 10% ghostwritten, you will have full rights, and
        your name will always go on the cover.
      </>
    ),
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Your Expertise, Transformed </span>
        <br className="md:block hidden" /> Into a Powerful Non-Fiction Book
      </>
    ),
    rightPara: (
      <>
        <span>Your insights become a well-structured, voice-matched manuscript grounded in precision and credibility.</span>
      </>
    ),
    steps: [
      "We listen to your concepts and ideas to research and create a precise, chapter-by-chapter outline before we start writing a single word.",
      "Your book should sound like you, and we write to match your voice and tone, be it casual, formal, thoughtful, or instructional.",
      "Accuracy is one of the keys, and we sure know that. We double-check all the information so your message remains impactful and trustworthy.",
    ],
  };

  const highlights = {
    tagline: "Why Nexell Book Writing ",
    title: (
      <>
        We Write Non-fiction Books with Clarity
        <span className="text-sage"> and Deadlines That Actually </span> Make
        Sense and Keep You Stress-free.
      </>
    ),
    description: (
      <>
        We are here to spark magic into your interesting reality through
        creative non-fiction book writing. Our non-fiction ghostwriter for hire
        focuses on structuring your content for greater influence on your
        readers, whether you want us to write a memoir, guide, or <Link href="/business-book-writing"> business book. </Link>
      </>
    ),
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Stories evolve, and your version should too. If you change your mind about a character or plotline, we are happy to make the necessary adjustments. We offer unlimited edits so your manuscript feels just right to you.",
      },
      {
        title: "Fiction-Ready Designers",
        description:
          "A great book deserves a cover that grabs attention. Our design team focuses on layout, typography, and visuals that fit your story perfectly. So the right readers stop, look, and read.",
      },
      {
        title: "Award-Winning Writers",
        description:
          "Our in-house team has published authors, journalists, and storytelling professionals who have worked in all genres. They know how to write stories that feel immersive and emotionally real.",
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
      "We are the best in the business, a non-fiction book writing company that works with you from idea to execution. We invite you to discuss your idea and see for yourself what our team can do.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Clear Communication",
        description:
          "We don’t have any hidden steps or confusing processes. We will explain everything before we begin and stay in touch throughout.",
      },
      {
        icon: Icon2,
        title: "Structured and Flexible",
        description:
          "We work around your availability and feedback style with a writing plan that’s easy to follow and adjust.",
      },
      {
        icon: Icon3,
        title: "No Fillers. Just Substance.",
        description:
          "We dodge the fluff and focus on value. All the sections we write have a purpose, no recycled ideas or overused phrasing.",
      },
      {
        icon: Icon4,
        title: "Lasting Results",
        description:
          "It’s all yours once it’s done. We write everything for long-term value, whether you want to self-publish, query agents, or use your book in your field.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my non-fiction book for me?",
      answer:
        "Yes. That’s exactly what we do. You bring the knowledge or story, and we turn it into a finished book with your name on it.",
    },
    {
      question: "How do I know the writer will understand my topic?",
      answer:
        "We pair you with a non-fiction ghostwriter who has experience in or knowledge of your subject. You’re never handed off to someone random.",
    },
    {
      question: "Will I be involved in the writing process?",
      answer:
        "Yes, we will keep you in the loop, share drafts regularly, and revise them according to your feedback. Everything will go as per your liking.",
    },
    {
      question: "Can you help me with publishing too?",
      answer:
        "Yes. We can help you with self-publishing or prepare your manuscript for traditional submission.",
    },
    {
      question: "Will you keep my content confidential?",
      answer:
        "100%. Everything will stay confidential, and you will have full ownership of your book and ideas.",
    },
    {
      question: "What if I don’t like the first draft?",
      answer:
        "Not a problem. That’s what revisions are for. We will work with you until it feels right to you.",
    },
    {
      question: "Can you take my notes and turn them into a book?",
      answer:
        "Definitely. We have worked from outlines, journal entries, recordings, and even napkin scribbles. So don’t worry about it and trust us with the process.",
    },
    {
      question: "What formats do you deliver in?",
      answer:
        "We deliver final drafts in Word and PDF. We can also format for Kindle or print if requested.",
    },
    {
      question: "How long does it take to write a non-fiction book?",
      answer:
        "Most of our projects take around 4–6 months, but it depends on the length and complexity of your project.",
    },
  ];

  const testimonials = [
    {
      text: "Didn’t think I’d ever write a book, but Nexell made it simple. Their non-fiction ghostwriter actually cared about my topic felt like a real collaboration.",
      name: "Lucas D.",
    },
    {
      text: "I sent a mess of voice notes and notes from my journal. Nexell turned it into a book I’m proud to have my name on.",
      name: "Nia B.",
    },
    {
      text: "They respected my voice, cleaned up the structure, and gave advice that actually made it stronger. Loved the experience.",
      name: "Kevin R.",
    },
    {
      text: "Honestly, I’d been stuck for years. Nexell’s team gave me momentum and helped me finish what I started.",
      name: "Sarah T.",
    },
  ];

  const hero = {
    title: "Hire Top Non-Fiction Writing Services in USA Near You ",
    highlightedText: " and Watch Your Story Turn Into Something Magical.",
    description: (
      <>
        Nonfiction writing resonates because it feels honest, thoughtful,
        and genuine. At <Link href="/"> Nexell </Link>, we take pride in
        providing non-fiction writing services for people like you who
        have something to say that’s worth reading, but need help putting
        it into the right words. We are the partner you have been
        searching for, offering memoirs, how-to guides, and subject-driven
        books. Let us help you write what matters.
      </>
    ),
    bookCover: { title: "Non-Fiction", accent: "Writing" },
  };

  const contact = {
    title: "Let’s Write",
    highlightedText: "Something That Matters",
    description: "Tell us your idea, your subject, or your story. We’ll take it from there — no pressure, no confusion. Just clear, honest help from people who know how to write good books.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Non-Fiction Book Writing Services USA | Nexell Book Writing",
        description: "Turn your knowledge, research & real-life experiences into a powerful non-fiction book. Our writers blend facts with storytelling that truly resonates. Get started for free.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Selection of nonfiction books" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
