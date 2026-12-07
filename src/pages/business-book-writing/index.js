import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/business-book-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/business-book-writing-assets/hero-section/37.webp";

export default function BusinessBookWritingPage() {
  const intro = {
    title: "Professional Yet Creative & Effective",
    subtitle: "Honest Business Book Writing Services",
    description:
      "If you have been looking for business book ghostwriter USA services that don’t just churn out words but listen, welcome. We don’t overstuff your book with fancy terms. We concentrate on telling your story in straightforward and flowery language that your readers can relate to. Our goal is to make your ideas succeed through honesty and transparency.",
    image: ImgRight,
    alt: "business book writing usa",
  };

  const hiringProcess = {
    leftTagline: "Business Book Ghostwriter Near Me ",
    leftTitle: "Nexell Business Book Writing ",
    leftDescription:
      "Deciding to hire a business book ghostwriter means that you will be inviting someone to understand your vision and voice. We take enough time to get to know your style, your business insights, and what matters to you. That way, when we write, it feels natural and authentic, like a conversation with a trusted partner. You will stay involved from start to finish with a clear process and no surprises.",
    leftDescription2: (
      <>
        Let us help you become{" "}
        <Link href="/book-marketing"> a bestselling </Link> business book
        author. It will be your vision, our creativity, and your concepts, our
        writing.
      </>
    ),
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Crafting Your Business </span> 
        <br className="md:block hidden" /> Story with Impact
      </>
    ),
    rightPara: (
      <>
        <span>We keep the core insights and vision of your business at the heart of every chapter.</span> 
      </>
    ),
    steps: [
      <>
        {" "}
        We capture your message with{" "}
        <Link href="/children-book-writing">
          {" "}
          child-friendly writing.{" "}
        </Link>{" "}
      </>,
      "We handle the writing process from start to finish.",
      "We structure your ideas into stories that flow smoothly and engage.",
      "We never lose sight of the heart behind your interesting book.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Us ",
    title: (
      <>
        Our
        <span className="text-sage"> Business Book Ghostwriting Services </span>
        Make Your Idea Creative and Insightful.
      </>
    ),
    description:
      "We know that writing a business book can be a bit overwhelming. That is why our business book writing USA services concentrate on making the process smooth and crystal clear. We take your ideas, combine them with our magical writing, and turn them into a solid outline, then draft chapters that straightforwardly tell your story. We are always open to your feedback and offer unlimited revisions so you get exactly what you want.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Stories evolve, and your version should too. If you change your mind about a character or plotline, we are happy to make the necessary adjustments. We offer unlimited edits so your manuscript feels just right to you.",
      },
      {
        title: "Fiction-Ready Designers",
        description: (
          <>
            A great book deserves a <Link href="/book-cover-design"> cover that grabs attention. </Link> Our design team
            focuses on layout, typography, and visuals that fit your story
            perfectly. So the right readers stop, look, and read.
          </>
        ),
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
        Here’s What Working With
        <span className="text-sage"> Nexell Looks Like</span>
      </>
    ),
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Outline Your Book Together",
        description:
          "Tell us your ideas, and we will map out the chapters and topics to organize your story logically.",
      },
      {
        icon: Icon2,
        title: "Draft Your Manuscript",
        description:
          "Our writers turn the outline into clear and engaging chapters that your readers will find insightful.",
      },
      {
        icon: Icon3,
        title: "Review and Refine",
        description:
          "You get to read and suggest changes so the book fits your voice perfectly. We will change anything you don’t like.",
      },
      {
        icon: Icon4,
        title: "Finalize for Publishing",
        description:
          "We polish the manuscript and help prepare it for the next steps, whether you self-publish or seek a publisher.",
      },
    ],
  };

  const faqs = [
    {
      question: "How do I hire a business book ghostwriter?",
      answer: "Just reach out and share your book idea or project details.",
    },
    {
      question: "Will the book reflect my voice?",
      answer:
        "Yes. We work hard to capture your tone and style, so it sounds like you.",
    },
    {
      question: "What if I only have an idea, not a full outline?",
      answer:
        "That’s okay. We help you shape your idea into a full plan and manuscript.",
    },
    {
      question: "Can I make changes during the writing process?",
      answer:
        "Absolutely. We offer unlimited revisions to ensure you’re satisfied.",
    },
    {
      question: "How long will it take to finish my book?",
      answer:
        "Most projects take between 3 and 6 months, depending on length and complexity.",
    },
    {
      question: "Is everything I share confidential?",
      answer:
        "Yes. We take your privacy seriously and keep all information secure.",
    },
    {
      question: "Do you assist with publishing?",
      answer:
        "We can guide you or connect you with professionals who handle publishing.",
    },
    {
      question: "Can I find a business book ghostwriter near me?",
      answer:
        "Yes, our team works remotely but communicates closely, so it’s like having a local ghostwriter.",
    },
    {
      question: "Why hire a ghostwriter instead of writing myself?",
      answer:
        "We save you time and make sure your ideas come across clearly and professionally.",
    },
  ];

  const testimonials = [
    {
      text: "Nexell captured my voice. I wasn’t sure how to start, but their team made the process easy.",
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
      text: "I wanted a writer who understood business and could keep things simple. Nexell nailed it. I highly recommend them.",
      name: "Tina M.",
    },
  ];

  const hero = {
    title: "Hire Business Book Writing USA Services That Tell Your ",
    highlightedText: " Story in Your Own Unique and Catchy Way",
    description: (
      <>
        You have spent years gaining experience, making tough decisions,
        and learning what works in business. Your story deserves to be
        read and shared with others, but{" "}
        <Link href="/"> writing a book </Link> is not easy. Our business
        book writing USA team helps you bring your ideas to life clearly
        and genuinely. We write books that sound like you, capture your
        message without the hassle.
      </>
    ),
    bookCover: { title: "Business Book", accent: "Writing" },
  };

  const contact = {
    title: "Let’s Start ",
    highlightedText: " Your Business Book",
    description: "Your story deserves to be told clearly and honestly. If you’re ready to work with us for your business book writing USA, then just get in touch. We are here to help you share your knowledge, experiences, and advice in a book that feels true to you.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Business Book Writing Services USA | Nexell Book Writing",
        description: "Share your expertise with the world. Our business ghostwriters craft clear, authoritative books that build your brand and position you as an industry leader. Free quote today.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Selection of bestselling nonfiction books" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
