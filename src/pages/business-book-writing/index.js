import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroMockup from "../../../public/bookwriting-pages-assets/business-book-writing-assets/business-hero-mockup.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/business-book-writing-assets/business-three-steps.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function BusinessBookWritingPage() {
  const intro = {
    title: "Business Books That Are Clear, Useful and Yours",
    subtitle: "Business Book Writing Services You Can Trust",
    description:
      "Looking for a business book ghostwriter in the USA who listens before writing? We skip the jargon and tell your story in plain, engaging language your readers can relate to. Our aim is to get your ideas across honestly and help them do some good.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Business book writing services in the USA",
  };

  const hiringProcess = {
    leftTagline: "Business Book Ghostwriter for Hire ",
    leftTitle: "Inkspire Business Book Writing ",
    leftDescription:
      "Hiring a business book ghostwriter means trusting someone with your ideas and your voice. We take time to learn your style, your experience and what you want readers to take away, so the writing sounds natural. You stay involved from start to finish, with a clear process and no surprises.",
    leftDescription2: (
      <>
        Let us help you write{" "}
        <Link href="/book-marketing"> a standout </Link> business book. You bring the experience and ideas, and we bring the writing.
      </>
    ),
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Crafting Your Business </span> 
        <br className="md:block hidden" /> Story with Impact
      </>
    ),
    rightPara: (
      <>
        <span>We keep your core insights and business goals at the heart of every chapter.</span> 
      </>
    ),
    steps: [
      <>
        {" "}
        We capture your message in{" "}
        <Link href="/children-book-writing">
          {" "}
          clear business language.{" "}
        </Link>{" "}
      </>,
      "We manage the writing process from start to finish.",
      "We organize your ideas into chapters that flow and hold attention.",
      "We keep your experience and purpose at the center of the book.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Business Book Writers",
    title: (
      <>
        Our
        <span className="text-sage"> Business Book Ghostwriting Services </span>
        Turn Your Experience into a Book People Use.
      </>
    ),
    description:
      "Writing a business book can feel like a lot, especially alongside your day job. Our business book writing services keep it simple. We gather your ideas, build a solid outline and draft chapters that tell your story directly. Your feedback shapes every round, and revisions are unlimited.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Markets shift and ideas sharpen. If you want to update an example, a framework or a whole chapter, we will revise it with you.",
      },
      {
        title: "Professional Book Design",
        description: (
          <>
            A strong book deserves a <Link href="/book-cover-design"> cover that earns attention. </Link> Our design team works on layout, typography and visuals that suit your subject, so the right readers stop and take a closer look.
          </>
        ),
      },
      {
        title: "Writers Who Get Business",
        description:
          "We pair you with a writer who can turn strategy, data and real experience into chapters that are easy to follow and worth quoting.",
      },
    ],
  };

  const features = {
    title: (
      <>
        Here’s What Working With
        <span className="text-sage"> Inkspire Looks Like</span>
      </>
    ),
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Outline Your Book Together",
        description:
          "You share your ideas, and we map out the chapters and topics so the story unfolds in a logical order.",
      },
      {
        icon: Icon2,
        title: "Draft Your Manuscript",
        description:
          "Our writers turn the outline into clear, engaging chapters packed with insight your readers can use.",
      },
      {
        icon: Icon3,
        title: "Review and Refine",
        description:
          "You read each draft and suggest changes until the book sounds like you. If something is not working, we fix it.",
      },
      {
        icon: Icon4,
        title: "Finalize for Publishing",
        description:
          "We polish the manuscript and prepare it for the next step, whether you self-publish or approach a publisher.",
      },
    ],
  };

  const faqs = [
    {
      question: "How do I hire a business book ghostwriter?",
      answer: "Get in touch and tell us about your book idea or project. We will talk through your goals and outline the next steps.",
    },
    {
      question: "Will the book reflect my voice?",
      answer:
        "Yes. We study your tone and style so the book reads the way you speak and think.",
    },
    {
      question: "What if I only have an idea, not a full outline?",
      answer:
        "That is fine. We help you develop the idea into a full plan and then into a manuscript.",
    },
    {
      question: "Can I make changes during the writing process?",
      answer:
        "Absolutely. Revisions are unlimited, so you can keep refining until you are satisfied.",
    },
    {
      question: "How long will it take to finish my book?",
      answer:
        "Most projects take between 3 and 6 months, depending on length and complexity.",
    },
    {
      question: "Is everything I share confidential?",
      answer:
        "Yes. We take your privacy seriously and keep your information secure.",
    },
    {
      question: "Do you assist with publishing?",
      answer:
        "Yes. We can guide you through publishing or connect you with professionals who handle it.",
    },
    {
      question: "Can I find a business book ghostwriter near me?",
      answer:
        "Yes. Our team works remotely and stays in close contact, so it feels much like working with someone local.",
    },
    {
      question: "Why hire a ghostwriter instead of writing myself?",
      answer:
        "It saves you time, and an experienced writer can help your ideas come across clearly and professionally.",
    },
  ];

  const testimonials = [
    {
      text: "Inkspire captured my voice. I wasn’t sure how to start, but their team made the process easy.",
      name: "Derek F.",
    },
    {
      text: "I found a true partner in my ghostwriter. They helped organize my thoughts and wrote a book that feels like me.",
      name: "Emily H.",
    },
    {
      text: "The process was simple, and I stayed involved every step. The final manuscript exceeded my expectations.",
      name: "Rob K.",
    },
    {
      text: "I wanted a writer who understood business and could keep things simple. Inkspire nailed it. I highly recommend them.",
      name: "Tina M.",
    },
  ];

  const hero = {
    image: HeroMockup,
    title: "Hire Business Book Writing Services That Tell Your ",
    highlightedText: " Story in a Clear and Memorable Way",
    description: (
      <>
        You have spent years gaining experience, making hard calls and learning what works. That knowledge is worth sharing, but{" "}
        <Link href="/"> writing a book </Link> takes time. Our business book writing team helps you get your ideas down clearly, in a book that sounds like you.
      </>
    ),
    bookCover: { title: "Business Book", accent: "Writing" },
  };

  const contact = {
    image: HeroMockup,
    title: "Let’s Start ",
    highlightedText: " Your Business Book",
    description: "If you are ready to share your knowledge, advice and experience in a book that feels true to you, get in touch. We will help you plan it.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Business Book Writing Services USA | Hire a Ghostwriter",
        description: "Turn your expertise into a credible book with business book writing services from a ghostwriter who listens first. Build authority and reach readers.",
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
