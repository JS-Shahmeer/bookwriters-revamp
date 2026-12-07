import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/self-help-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/self-help-writing-assets/hero-section/hero-right.webp";

export default function SelfHelpWritingPage() {
  const intro = {
    title:
      "Hire a Self-Help Book Writer Who Gets What You’re Trying To Say and Deliver",
    subtitle: "Self-help book ghostwriting services at Nexell",
    description: (
      <>
        We are here to listen and understand before we write. Our experienced
        self-help <Link href="/"> book writers </Link> sit with your story, ask
        the right questions, and organize your ideas into something people will
        actually want to read. We write in your tone, not ours. So by the time
        the book is done, it still sounds like you, just a clearer, stronger
        version.
      </>
    ),
    image: ImgRight,
    alt: "self help book writing services",
  };

  const hiringProcess = {
    leftTagline: "Looking for a Self-Help Book Ghostwriter for Hire?",
    leftTitle: "Nexell Self-Help Writing",
    leftDescription: (
      <>
        You don’t need to be a professional speaker or bestselling coach to
        write a great self-help book. You just need the right person to help you
        tell your story well. Our self-help book <Link href="/ghost-writing-services"> ghostwriters </Link> are available for
        hire to walk with you through every stage, from planning, writing,
        editing, to everything in between.
      </>
    ),
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Self-Help Books That </span> 
        <br className="md:block hidden" /> Reflect Your Voice
      </>
    ),
    rightPara: (
      <>
        <span>From research to outlining to writing, we craft a self-help book that is accurate, clear, and aligned with your tone.</span>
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
        Self-Help Book Ghostwriting Services Near You -
        <span className="text-sage"> We are Your Creative Partners </span> and
        Your Trusted Story Tellers.
      </>
    ),
    description:
      "Some clients come with a rough outline. Others just have a voice note or a sentence that won’t leave their head. Wherever you’re starting, our self-help book writing services are built to meet you there. We’ll ask questions, build a structure, and work draft by draft until your message feels clear and real.",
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
        How We Support You Through{" "}
        <span className="text-sage"> Self-Help Book Writing</span>
      </>
    ),
    description:
      "Our writing keeps your unique voice genuine and approachable to make sure that your message feels like a conversation, not a lecture.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First",
        description:
          "We understand where you're coming from before writing anything. We ask real questions and take time to get a feel for your tone, message, and audience.",
      },
      {
        icon: Icon2,
        title: "We Build With You",
        description:
          "You’re not handing off your story. You’re writing it with us. You approve every step, from the outline to each chapter draft.",
      },
      {
        icon: Icon3,
        title: "We Keep Things Simple",
        description:
          "No jargon or industry lingo. We keep things easy, clear, and focused. Our self-help book writing services USA are made to reduce stress, not add more.",
      },
      {
        icon: Icon4,
        title: "We Finish What We Start",
        description:
          "You won’t be left hanging halfway. Once we commit, we see your project through. No ghosting, and no skipped deadlines.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my self-help book?",
      answer:
        "Yes, absolutely. A lot of authors use self-help book ghostwriting services when they have a message but don’t know how to get it on paper. That’s what we’re here for — to write it with your voice, your way.",
    },
    {
      question: "Do I need to figure out everything before starting?",
      answer:
        "Not at all. Some people come to us with full outlines, while others just have a topic or a rough idea. We will create the whole thing for you step-by-step.",
    },
    {
      question: "Will I get to review drafts?",
      answer:
        "Of course. It’s your book. We’ll share every draft with you as we go — nothing gets finalized without your input.",
    },
    {
      question: "How long does it take to write a self-help book?",
      answer:
        "Most of our self-help book projects take around 3 to 6 months, but it depends on the length and how deep we’re going with the content.",
    },
    {
      question: "Will it still sound like me?",
      answer:
        "Yes, 100%. Our job as self-help book ghostwriters is to write in your voice, not ours. We listen closely to how you speak and explain things, then write in that tone.",
    },
    {
      question: "I started writing, but now I’m stuck. Can you help?",
      answer:
        "Yes. We can work from whatever you’ve written so far. We’ll organize it, rewrite if needed, and finish it perfectly for you.",
    },
    {
      question: "When will the book be ready for publishing?",
      answer:
        "Yes. You’ll get a clean, final manuscript that’s ready to send to publishers or upload to Amazon. If you need help with formatting or design, we’ve got some solid contacts too.",
    },
    {
      question: "Is this all private?",
      answer:
        "Yes completely. Every call, every draft, every idea stays between you and us. Ghostwriting is based on trust, and we don’t take that lightly.",
    },
    {
      question: "Can you help with publishing too?",
      answer:
        "While we focus on self-help book writing services, we’ll point you in the right direction for publishing and connect you with editors or cover designers if you need them.",
    },
  ];

  const testimonials = [
    {
      text: "Working with Nexell felt like having someone finally understand what I was trying to say. I came in with messy notes and scattered thoughts, and they helped turn it into a real book. It still sounds like me, just clearer and stronger.",
      name: "Ayesha S.",
    },
    {
      text: "I always wanted to write a book about my coaching journey but never had the time or structure. Nexell made the process feel doable. They listened, asked the right questions, and somehow turned my half-drafts into a finished story I’m proud of.",
      name: "Jacob M.",
    },
    {
      text: "I was nervous about hiring a self-help book ghostwriter because I thought it would lose my voice. But Nexell helped me find what I was really trying to say. It felt more like a collaboration than outsourcing.",
      name: "Latifa R.",
    },
    {
      text: "I had a rough draft that felt flat. Nexell helped me reshape it, added what was missing, and brought my ideas to life. The final version feels honest and personal, like something I can truly stand behind.",
      name: "David R.",
    },
  ];

  const hero = {
    title: "Self-Help Book Writing Services That Speak to Real People -",
    highlightedText: " Let Us Help You Be the Best-selling Author in the USA",
    description: "We write the kind of self-help book that doesn’t just sound smart. It connects. Let us create that into a book with clarity, heart, and a message that sticks, whether you’ve lived through something, learned something, or taught something that can help others. Our self-help book writing services USA team works tirelessly on your concept from start to finish, and makes sure that your voice stays.",
    bookCover: { title: "Self-Help", accent: "Writing" },
  };

  const contact = {
    title: "Let’s",
    highlightedText: "Get in Touch",
    description: "Don’t wait for the perfect time, as it’s already here. Choosing our self-help book writing services will let you move from idea to finished book without getting stuck and stressed.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "No.1 Self-Help Book Writing Services in the USA",
        description: "Get expert self-help book writing services in the USA. Hire our professional self-help book ghostwriter to turn your personal story into an impactful book.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Stack of self-help books" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
