import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/self-help-writing-assets/selfhelp-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/self-help-writing-assets/selfhelp-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/self-help-writing-assets/selfhelp-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function SelfHelpWritingPage() {
  const intro = {
    title:
      "Hire a Self-Help Book Writer Who Understands What You Want to Say",
    subtitle: "Self-Help Book Ghostwriting Services at Inkspire",
    description: (
      <>
        We listen and learn before we write. Our self-help <Link href="/"> book writers </Link> sit with your story, ask the right questions and organize your ideas into a book people will want to read. We write in your voice, not ours, so the finished book still sounds like you, only clearer and stronger.
      </>
    ),
    image: ThreeSteps,
    wideImage: true,
    alt: "Self-help book writing services",
  };

  const hiringProcess = {
    leftTagline: "Looking for a Self-Help Book Ghostwriter?",
    leftTitle: "Inkspire Self-Help Writing",
    leftDescription: (
      <>
        You don’t need to be a professional speaker or bestselling coach to write a helpful book. You need someone who can help you tell it well. Our self-help book <Link href="/ghost-writing-services"> ghostwriters </Link> are ready to work with you at every stage, from planning and writing to editing and beyond.
      </>
    ),
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Self-Help Books That </span> 
        <br className="md:block hidden" /> Reflect Your Voice
      </>
    ),
    rightPara: (
      <>
        <span>From research and outlining to the final chapter, we write a self-help book that is accurate, clear and true to your tone.</span>
      </>
    ),
    steps: [
      "We listen to your ideas, research the topic and build a chapter-by-chapter outline before we write a word.",
      "Your book should sound like you, so we match your tone, whether it is casual, formal, reflective or instructional.",
      "Accuracy matters. We check the information in your book so your message stays trustworthy.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Self-Help Writers",
    title: (
      <>
        Self-Help Book Ghostwriting Services:
        <span className="text-sage"> Your Creative Partners </span> and Trusted Storytellers.
      </>
    ),
    description:
      "Some clients arrive with a rough outline. Others have a voice note or one idea they can’t let go of. Wherever you are starting, we ask questions, build a structure and work draft by draft until your message feels clear and real.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Your advice may sharpen as you write. If you want to change an exercise, an example or a whole chapter, we will revise it with you.",
      },
      {
        title: "Reader-Friendly Design",
        description:
          "Self-help readers want to find ideas quickly. Our designers create a clean layout, clear headings and a cover that suits your message.",
      },
      {
        title: "Writers Who Coach Clearly",
        description:
          "We pair you with a writer who can turn your method and experiences into practical chapters that readers can actually apply.",
      },
    ],
  };

  const features = {
    title: (
      <>
        How We Support You Through{" "}
        <span className="text-sage"> Self-Help Book Writing</span>
      </>
    ),
    description:
      "We keep your voice genuine and approachable, so your message reads like a conversation, not a lecture.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First",
        description:
          "Before writing anything, we learn where you are coming from. We ask real questions about your tone, message and audience.",
      },
      {
        icon: Icon2,
        title: "We Build With You",
        description:
          "You are not handing off your story. You write it with us and approve each step, from the outline to every chapter.",
      },
      {
        icon: Icon3,
        title: "We Keep Things Simple",
        description:
          "No jargon or industry lingo. Our self-help book writing services keep the process clear and focused, so writing feels less stressful.",
      },
      {
        icon: Icon4,
        title: "We Finish What We Start",
        description:
          "You won’t be left halfway. Once we commit to your project, we see it through and keep you updated on the schedule.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my self-help book?",
      answer:
        "Yes. Many authors use self-help book ghostwriting services when they have a message but don’t know how to get it on paper. We write it with you, in your voice.",
    },
    {
      question: "Do I need to figure out everything before starting?",
      answer:
        "Not at all. Some people bring full outlines, while others have just a topic or a rough idea. We build it with you step by step.",
    },
    {
      question: "Will I get to review drafts?",
      answer:
        "Of course. It’s your book. We share each draft as we go, and nothing is final without your input.",
    },
    {
      question: "How long does it take to write a self-help book?",
      answer:
        "Most self-help book projects take about 3 to 6 months, depending on the length and depth of the content.",
    },
    {
      question: "Will it still sound like me?",
      answer:
        "Yes. Writing in your voice is our job. We listen closely to how you speak and explain things, then write in that tone.",
    },
    {
      question: "I started writing, but now I’m stuck. Can you help?",
      answer:
        "Yes. We can work from whatever you have written so far, organize it, rewrite where needed and finish it with you.",
    },
    {
      question: "When will the book be ready for publishing?",
      answer:
        "When you approve the final draft, you receive a clean manuscript that is ready to send to publishers or upload to Amazon. We can also help with formatting and design.",
    },
    {
      question: "Is this all private?",
      answer:
        "Yes. Your calls, drafts and ideas stay between you and us. Ghostwriting is built on trust, and we don’t take that lightly.",
    },
    {
      question: "Can you help with publishing too?",
      answer:
        "Yes. Along with writing, we can guide you on publishing and connect you with editors or cover designers if you need them.",
    },
  ];

  const testimonials = [
    {
      text: "Working with Inkspire felt like having someone finally understand what I was trying to say. I came in with messy notes and scattered thoughts, and they helped turn it into a real book. It still sounds like me, just clearer and stronger.",
      name: "Ayesha S.",
    },
    {
      text: "I always wanted to write a book about my coaching journey but never had the time or structure. Inkspire made the process feel doable. They listened, asked the right questions, and somehow turned my half-drafts into a finished story I’m proud of.",
      name: "Jacob M.",
    },
    {
      text: "I was nervous about hiring a self-help book ghostwriter because I thought it would lose my voice. But Inkspire helped me find what I was really trying to say. It felt more like a collaboration than outsourcing.",
      name: "Latifa R.",
    },
    {
      text: "I had a rough draft that felt flat. Inkspire helped me reshape it, added what was missing, and brought my ideas to life. The final version feels honest and personal, like something I can truly stand behind.",
      name: "David R.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Self-Help Book Writing Services That Speak to Real People:",
    highlightedText: " Write a Book That Helps Your Readers",
    description: "We write self-help books that do more than sound smart. They connect. Whether you have lived through something, learned something or taught something that can help others, we turn it into a book with clarity and heart. Our self-help ghostwriters work with you from start to finish and keep your voice at the center.",
    bookCover: { title: "Self-Help", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Let’s",
    highlightedText: "Get in Touch",
    description: "You don’t need to wait for the perfect time. Our self-help book writing services help you move from idea to finished book without getting stuck or stressed.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Self-Help Book Writing Services USA | Hire a Ghostwriter",
        description: "Hire a self-help ghostwriter. Our self-help book writing services turn your experience and advice into a clear, practical book in your own voice. Free quote.",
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
