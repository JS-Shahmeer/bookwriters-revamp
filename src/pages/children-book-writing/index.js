import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/children-book-writing-assets/children-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/children-book-writing-assets/children-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/children-book-writing-assets/children-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function ChildrenBookWritingPage() {
  const intro = {
    title: "Stories That Speak to Young Minds",
    subtitle: "Children’s Book Writing: Big Ideas for Little Readers",
    description:
      "We help you bring playful, heartfelt or educational stories to life with age-appropriate language and vivid ideas for visuals. Writing for children takes purpose. Our children’s book writers pay close attention to rhythm, tone and lesson, so your story stays with young readers long after the last page.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Children’s book writing services in the USA",
  };

  const hiringProcess = {
    leftTagline: "Hire Children’s Book Writers Who Get It",
    leftTitle: "Inkspire Children’s Book Writing",
    leftDescription:
      "You want a story that feels simple but says something big. That is not easy, but it is very doable. Our children’s book ghostwriters work closely with you to understand your message and turn it into a story that kids and parents enjoy together.",
    leftDescription2:
      "When you hire children’s book writers from Inkspire, you get more than a writer. You get a creative partner.",
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">From Idea to Engaging</span>
        <br className="md:block hidden" /> Children’s Book
      </>
    ),
    rightPara: (
      <>
        <span>Where childhood imagination becomes stories worth rereading.</span>
      </>
    ),
    steps: [
      "We capture your message in child-friendly language.",
      "We manage the writing process from start to finish.",
      "We shape your ideas into stories that flow and keep kids listening.",
      "We keep the heart of your story at the center of every page.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Children’s Book Writers",
    title: (
      <>
        We offer a
        <span className="text-sage"> children’s book writing service USA </span>
        that balances imagination with structure.
      </>
    ),
    description: (
      <>
        You stay in control and get support at every stage, whether it is a picture book, an early reader or a chapter book. We help you brainstorm, draft, polish and prepare for publication. If you <Link href="/book-illustrator"> want illustrations, </Link> we can create artwork that matches your story’s tone and age group.
      </>
    ),
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "A story often gets better with each pass. If you want to change a name, a rhyme or the whole ending, we will rework it with you.",
      },
      {
        title: "Child-Friendly Design",
        description:
          "Bright covers and readable layouts matter in children’s books. Our designers plan the type and visuals around your readers’ age group.",
      },
      {
        title: "Writers Who Know Kids",
        description:
          "We pair you with a writer who understands reading levels, pacing and the kind of detail that makes a young reader ask for the story again.",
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
      "A children’s story may look simple, but telling it well takes skill. Here is how we turn your idea into a finished book.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First",
        description:
          "We talk about your idea, what makes it special and who it is for, so the writing fits your voice and your goals.",
      },
      {
        icon: Icon2,
        title: "You Stay Involved",
        description:
          "You are part of every step, from outline to final version. You tell us what feels right, and we write around it.",
      },
      {
        icon: Icon3,
        title: "We Write, You Approve",
        description:
          "When the draft is ready, you review it and suggest changes. We revise until you are happy with it.",
      },
      {
        icon: Icon4,
        title: "It’s All Yours",
        description: (
          <>
            When the book is finished, the rights are yours. Your name goes on the cover, and we stay behind the scenes, as good
            <Link href="/ghost-writing-services"> ghostwriters </Link> for children’s books should.
          </>
        ),
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write a children’s book for me?",
      answer:
        "Yes. Our children’s book ghostwriters can take your idea, big or small, and turn it into a polished manuscript that is ready for publishing.",
    },
    {
      question: "What if I don’t know how to start the book?",
      answer:
        "That’s fine. We will help you work out the structure, tone and main message, starting from wherever you are.",
    },
    {
      question: "Will it still sound like my story?",
      answer:
        "Yes. We take time to understand your voice and intention, so the book feels true to you even though we help write it.",
    },
    {
      question: "Do I get to review the drafts?",
      answer:
        "Yes. You see the work at each stage, and we revise until you are satisfied.",
    },
    {
      question: "What kinds of children’s books do you write?",
      answer:
        "Picture books, early readers, educational stories, bedtime stories and middle-grade fiction. Tell us what you have in mind.",
    },
    {
      question: "Can you help with illustrations?",
      answer:
        "Yes. Our illustrators create artwork for children’s books that matches your story’s tone and audience.",
    },
    {
      question: "How long does it take?",
      answer:
        "Many children’s book projects take 4 to 8 weeks, depending on length, revisions and illustrations.",
    },
    {
      question: "Will I own the rights to the finished book?",
      answer:
        "Yes. Once the manuscript is final, it belongs to you. You are the author and rights holder.",
    },
    {
      question: "Do you help with publishing or marketing?",
      answer:
        "Yes. Once your book is written, we can help you publish and promote it.",
    },
  ];

  const testimonials = [
    {
      text: "I gave Inkspire a messy idea scribbled in my phone notes. They turned it into a bedtime story, and my daughter now asks for it every night. Extremely happy and grateful.",
      name: "Noah T.",
    },
    {
      text: "I was nervous about hiring a ghostwriter, but Inkspire made it so easy. They respected my vision and made the story even better than I imagined.",
      name: "Sana A.",
    },
    {
      text: "I wanted to write something for my students, but had no idea where to begin. Inkspire asked the right questions and handled everything. My students loved the book.",
      name: "Jared P.",
    },
    {
      text: "My story was personal, and I didn’t want it to feel generic. Inkspire nailed the emotion, the tone, everything. Can’t wait to write more with them.",
      name: "Lina H.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Where Childhood Meets Creativity: ",
    highlightedText: " Children’s Book Writing Services in the USA",
    description: (
      <>
        The best children’s stories are more than words on a page. They spark a child’s imagination. Whether you have a rough idea or simply a message you want kids to understand, our children’s book writing services help you turn it into something magical. Our picture book writers shape the story, the rhythm and the page turns together. We do more than <Link href="/"> write books. </Link> We help you inspire, teach and entertain the next generation.
      </>
    ),
    bookCover: { title: "Children’s Book", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Ready to ",
    highlightedText: " Discuss Your Ideas?",
    description: "We are here to help you make a book children will want to read again and again. Reach out about our children’s book writing service and tell us your idea.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Children’s Book Writing Services USA | Inkspire",
        description: "Our children’s book writing services pair you with experienced children’s book writers for picture books, early readers and middle grade. Free quote.",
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
