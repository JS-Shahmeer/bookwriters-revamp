import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/children-book-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/children-book-writing-assets/hero-section/hero-right.webp";

export default function ChildrenBookWritingPage() {
  const intro = {
    title: "Stories That Speak to Young Minds",
    subtitle: "Children’s Books Writing - Big Ideas for Little Readers",
    description:
      "We will help you bring playful, heartfelt, or educational stories to life with age-appropriate language, themes, and catchy visuals. Our team knows that writing for children means writing with an objective. Our creative children's book writer will carefully write every story with the right rhythm, tone, and lesson, so that it sticks with your playful readers long after the last page. Let us help you create something both imaginative and influential.",
    image: ImgRight,
    alt: "Children's Book Writing Service usa",
  };

  const hiringProcess = {
    leftTagline: "Hire Children’s Book Writers Who Get It",
    leftTitle: "Nexell Children’s Book Writing",
    leftDescription:
      "You want to write a story that feels simple, but says something big. We know that it’s not easy, but it is possible. Our experienced children’s book ghostwriter works closely with you to understand your message and translate it into a story that kids and their parents will find amusing.",
    leftDescription2:
      "You’re getting more than writers when you hire children’s book writers from Nexell. You’re getting co-creators.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">From Idea to Engaging</span>
        <br className="md:block hidden" /> Children’s Book
      </>
    ),
    rightPara: (
      <>
        <span>Where childhood imagination becomes unforgettable stories.</span>
      </>
    ),
    steps: [
      "We capture your message with child-friendly writing.",
      "We handle the writing process from start to finish.",
      "We structure your ideas into stories that flow smoothly and engage.",
      "We never lose sight of the heart behind your interesting book.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Us ",
    title: (
      <>
        We offer a
        <span className="text-sage"> children’s book writing service USA </span>
        that balances creativity with structure.
      </>
    ),
    description: (
      <>
        Our process is designed to give you full control with full support,
        whether it’s a picture book, early reader, or chapter book. We’re here
        for the whole journey from brainstorming and drafting to polishing and
        preparing for publication. If you <Link href="/book-illustrator"> want illustrations, </Link> then we will
        create them to match your story’s tone and target age group.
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
        What to Expect From
        <span className="text-sage"> Our Process</span>
      </>
    ),
    description:
      "Your story may be simple, but telling it the right way takes real skill. This is how we turn your vision into a beautifully written children’s book:",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First",
        description:
          "We’ll talk about your idea, what makes it special, and what age group it’s for. We ask the right questions so that our writing fits your voice and your goals.",
      },
      {
        icon: Icon2,
        title: "You Stay Involved",
        description:
          "You’ll be part of every step from outline to draft to final version. You tell us what feels right, and we write the story around it.",
      },
      {
        icon: Icon3,
        title: "We Write, You Approve",
        description:
          "When the draft is done, you’ll have a chance to review and suggest changes. We revise until it feels just right to you.",
      },
      {
        icon: Icon4,
        title: "It’s All Yours",
        description: (
          <>
            When the book is ready, the rights are 100% yours. Your name goes on
            the cover, and we disappear behind the scenes, just as good
            <Link href="/ghost-writing-services"> ghostwriters </Link> for children’s
            books should.
          </>
        ),
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write a children’s book for me?",
      answer:
        "Yes. Our children’s book ghostwriters for hire can take your idea, big or small, and turn it into a professional and publish-ready manuscript.",
    },
    {
      question: "What if I don’t know how to start the book?",
      answer:
        "That’s okay. We are here to help you brainstorm structure, tone, and the main message. We start where you are.",
    },
    {
      question: "Will it still sound like my story?",
      answer:
        "Yes. We take time to understand your voice and intention so that your book feels true to your heart, even if we are the ones writing it.",
    },
    {
      question: "Do I get to review the drafts?",
      answer:
        "Yes. You’ll see every step along the way, and we’ll revise until you’re satisfied.",
    },
    {
      question: "What kinds of children’s books do you write?",
      answer:
        "We write picture books, early readers, educational stories, bedtime stories, and middle-grade fiction. Tell us what you need, and we’ll be ready to work on it.",
    },
    {
      question: "Can you help with illustrations?",
      answer:
        "Yes. We have in-house illustration experts for children’s books, and they will effortlessly match your story’s tone and audience.",
    },
    {
      question: "How long does it take?",
      answer:
        "Some children’s book writing takes 4–8 weeks, depending on complexity, revisions, and illustration needs.",
    },
    {
      question: "Will I own the rights to the finished book?",
      answer:
        "Yes. Once the manuscript is finalized, it belongs entirely to you. You are the sole author and rights holder.",
    },
    {
      question: "Do you help with publishing or marketing?",
      answer:
        "Yes, we can help you with your publishing and your marketing needs once your children’s book is done.",
    },
  ];

  const testimonials = [
    {
      text: "I gave Nexell a messy idea scribbled in my phone notes. They turned it into a bedtime story, and my daughter now asks for it every night. Extremely happy and grateful.",
      name: "Noah T.",
    },
    {
      text: "I was nervous about hiring a ghostwriter, but Nexell made it so easy. They respected my vision and made the story even better than I imagined.",
      name: "Sana A.",
    },
    {
      text: "I wanted to write something for my students, but had no idea where to begin. Nexell asked the right questions and handled everything. My students loved the book.",
      name: "Jared P.",
    },
    {
      text: "My story was personal, and I didn’t want it to feel generic. Nexell nailed the emotion, the tone, everything. Can’t wait to write more with them.",
      name: "Lina H.",
    },
  ];

  const hero = {
    title: "Where Childhood Meets Creativity and Joyful Vision - ",
    highlightedText: " Children’s Book Writing Service USA",
    description: (
      <>
        The best children’s stories are more than words on pages. They are
        the spark that lights up a child’s imagination. At Nexell, we are
        here to help you bring that spark. Our children’s book writing
        service converts your vision into something magical, whether you
        have a rough idea or just a message you want kids to understand.
        We don’t just <Link href="/"> write books. </Link> We help you in
        inspiring, teaching, and entertaining the next generation.
      </>
    ),
    bookCover: { title: "Children’s Book", accent: "Writing" },
  };

  const contact = {
    title: "Ready to ",
    highlightedText: " Discuss Your Ideas?",
    description: "We’re here to help you create a book that children will want to read again and again. Reach out to us today for our children’s book writing service USA, as our company is built for people like you who are creative, caring, and ready to inspire.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Children's Book Writing Services USA | Nexell Book Writing",
        description: "Creative, age-appropriate children's books written by specialist writers who understand young minds. From picture books to middle grade let's write yours today.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Colourful children’s picture books" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
