import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/biography-writing-assets/biography-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/biography-writing-assets/biography-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/biography-writing-assets/biography-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function BiographyWritingPage() {
  const intro = {
    title: "Bring Your Story to Life with Inkspire’s Biography Writing Services",
    subtitle: "Biography Writers for Hire Who Turn Moments into Lasting Stories",
    description:
      "Looking for a biography writer who really listens? Our team writes each chapter to reflect the person behind the words, whether you are telling your own life or honoring someone who inspired you. We handle interviews, fact-checking, storytelling and final drafts, and turn a life into a book that inspires, teaches or preserves a memory.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Biography writer",
  };

  const hiringProcess = {
    leftTagline: "Hire a Biography Writer You Can Trust",
    leftTitle: "Inkspire Biography Writing",
    leftDescription: (
      <>
        Working with <Link href="/ghost-writing-services"> a ghostwriter </Link> should feel like talking to someone who understands. Here is why people choose Inkspire to hire a biography writer.
      </>
    ),
    leftDescription2:
      "Your story deserves more than ink on paper. It deserves a writer who sees you.",
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Telling Your Life </span>
        <br className="md:block hidden" /> Story with Authenticity
      </>
    ),
    rightPara: (
      <>
        <span>We listen, understand and turn your experiences into a polished, honest story that reflects your voice and emotions.</span>
      </>
    ),
    steps: [
      "We listen before we write. Your truth matters more than fancy words.",
      "Our process is clear, respectful and paced to your comfort.",
      "We capture events along with your tone, rhythm and emotion.",
      "We deliver the story you want to tell, with empathy and care.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Biography Writers",
    title: (
      <>
        Trusted Support with
        <span className="text-sage"> Biography Writing Services </span> Tell a Life Story That Lasts.
      </>
    ),
    description: (
      <>
        We understand the trust it takes to hand your story to someone new. <Link href="/"> At Inkspire, </Link> we want the process to feel right from the first conversation. Our biography writing services are flexible and built around storytelling that sounds like you.
      </>
    ),
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Want to add detail to a chapter or change how a moment is told? No problem. We keep revising until it feels right.",
      },
      {
        title: "Design That Matches the Story",
        description: (
          <>
            A well-designed <Link href="/ebook-cover-design"> book cover </Link>{" "}
            is more than a nice touch. It is part of the legacy. We create visuals that suit your story’s tone and era.
          </>
        ),
      },
      {
        title: "Writers Who Understand Legacy",
        description: (
          <>
            <Link href="/"> Our writers </Link> know what it means to write someone’s life. They approach personal stories with care, curiosity and respect for the facts.
          </>
        ),
      },
    ],
  };

  const features = {
    title: (
      <>
        What You Get When <span className="text-sage"> You Work With Us </span>
      </>
    ),
    description:
      "Your story, your voice and our support. Here is what working with our biography writers includes:",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Steady Progress",
        description:
          "A structured, collaborative process keeps your book moving from the first interview to the final draft.",
      },
      {
        icon: Icon2,
        title: "Revisions That Respect Your Voice",
        description:
          "From small tone changes to chapter edits, we revise with care and always check with you.",
      },
      {
        icon: Icon3,
        title: "Cover Design That Represents You",
        description:
          "Your biography deserves a look that suits its content, whether modern, classic or somewhere in between.",
      },
      {
        icon: Icon4,
        title: "Real Writers, Real Experience",
        description: (
          <>
            Our team brings <Link href="/non-fiction-writing"> nonfiction </Link> writing skills to every project, with a focus on biographies that feel personal and true.
          </>
        ),
      },
    ],
  };

  const faqs = [
    {
      question: "What does a biography writer do?",
      answer:
        "A biography writer turns a life into a readable story through interviews and research, keeping the facts accurate and the emotion honest.",
    },
    {
      question: "Can I be involved in the writing process?",
      answer:
        "Yes. We schedule regular check-ins and welcome your feedback, so the story stays authentic.",
    },
    {
      question: "How long does it take to complete a biography?",
      answer:
        "It depends on length and complexity, but usually 3 to 6 months. We share a timeline before we begin.",
    },
    {
      question: "Do I need to have a draft or outline before I begin?",
      answer:
        "Not at all. Whether you have an idea or detailed notes, we start from where you are and guide the process.",
    },
    {
      question: "What if I want to include interviews or family input?",
      answer:
        "We can include insights from family, friends or colleagues. We will help gather them and weave them into the story.",
    },
    {
      question: "Can you help me publish my biography once it’s finished?",
      answer:
        "Yes. We help with formatting and editing and support you through traditional or self-publishing.",
    },
    {
      question: "Is everything I share with you confidential?",
      answer:
        "Yes. Your personal details, interviews and drafts stay confidential, and we are happy to sign an NDA.",
    },
    {
      question:
        "Do you write biographies for public figures or private individuals?",
      answer:
        "Both. Public figures, entrepreneurs and families preserving a story all receive the same care.",
    },
    {
      question: "How do I get started?",
      answer:
        "Send us your idea or questions. We will set up a call to hear your story and explain our approach.",
    },
  ];

  const testimonials = [
    {
      text: "I had years of journals and memories, but Inkspire made them into something my kids and grandkids could hold. I am beyond grateful and happy that I chose them.",
      name: "Alyssa H.",
    },
    {
      text: "I wanted to tell my late father’s story. Inkspire handled it with so much care and the book brought peace to our whole family.",
      name: "T. Morgan",
    },
    {
      text: "Didn’t expect to feel so heard. The process felt safe and respectful from start to finish. Thanks Inkspire! Well done.",
      name: "James R.",
    },
    {
      text: "This was personal. I wasn’t sure anyone could tell my story without changing, but they kept every bit of it true. So thankful.",
      name: "Sana I.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Biography Writing Services That Capture a Lifetime,",
    highlightedText: "Written by Our Book Writing Team in the USA",
    description: "A great biography is more than a list of events. It is a legacy on paper, where each stumble, triumph and turning point becomes part of a story worth remembering. Our biography writers don’t invent drama or exaggerate. They bring out what is real and make it memorable for your readers and the generations after you.",
    bookCover: { title: "Biography", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Let’s Begin",
    highlightedText: "Your Biography Today",
    description: "There is no perfect time to start your story, only the moment you decide to. Let us help you tell it with care and craft.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Biography Writing Services USA | Hire a Biography Writer",
        description: "Hire a biography writer to research, interview and write a life story that feels true. Our biography writing services include editing and publishing.",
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
