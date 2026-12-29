import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function FictionWritingPage() {
  const intro = {
    title: "Fiction That Grabs Readers and Keeps Them Hooked",
    subtitle: "Fiction Writing Services for Authors in the USA",
    description: (
      <>
        Looking for a fiction writer who understands your story? Our fiction ghostwriters turn your ideas into complete novels with characters readers care about. From building a fictional world to tightening a plot, we shape every detail around your vision. As a{" "}
        <Link href="/">book writing</Link> company, we would love to show you what we can do with yours.
      </>
    ),

    image: ImgRight,
  };

  const hiringProcess = {
    leftTagline: "Get Your Incredible Story Published By",
    leftTitle: "Hire a Fiction Ghostwriter at Inkspire",
    leftDescription:
      "Your idea matters to you, so it matters to us. Here is why authors trust us with their fiction:",
    leftDescription2:
      "When you hire a ghostwriter from Inkspire, you get more than pages. You get a creative partner from the first idea to the final draft.",
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Crafting Fiction That</span>
        <br className="md:block hidden" /> Feels Personal, Real, and True to You
      </>
    ),
    rightPara: (
      <>
        <span>We turn your ideas into vivid fiction that matches your tone, pacing and emotional depth.</span>
      </>
    ),
    steps: [
      "We match the storytelling to your tone, pacing and mood.",
      "We keep the process clear and personal, with no confusing steps.",
      "We treat your idea with the same care we would give our own.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Fiction Writers",
    title: (
      <>
        We provide
        <span className="text-sage"> fiction writing services USA </span> delivered on a clear schedule, with you in control of the story.
      </>
    ),
    description:
      "Ready to finish your novel? Tell us where you are, whether it is a single scene or a half-written draft, and we will help you plan what comes next.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Stories change as they grow. If you rethink a character or a twist, we will rework it until the manuscript feels right.",
      },
      {
        title: "Covers Made for Fiction",
        description:
          "Your cover is the first thing readers see. Our designers match the artwork, type and layout to your genre so your novel catches the right eye.",
      },
      {
        title: "Genre-Savvy Writers",
        description:
          "We pair you with a writer who knows your genre, from its pacing to what its readers expect, and who can make a scene feel real.",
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
      "Writing a novel together should feel exciting, not stressful. Here is what you can expect from our fiction writing services.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Always On Time",
        description:
          "We follow a structured plan, so you always know what is happening now and when to expect the next draft.",
      },
      {
        icon: Icon2,
        title: "Unlimited Revisions",
        description:
          "Want to change a scene, a chapter or a whole plotline? We will keep revising until it works.",
      },
      {
        icon: Icon3,
        title: "Cover Design That Works",
        description:
          "Readers do judge a book by its cover. We design covers that make them stop, look and want to read on.",
      },
      {
        icon: Icon4,
        title: "Writers Who Know Fiction",
        description:
          "Your writer and editor understand character, structure and dialogue, and they know how to keep the pages turning.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my fiction book for me?",
      answer:
        "Yes. Many authors have a great idea but need help turning it into a full story. Working with a ghostwriter is a common and trusted way to do that.",
    },
    {
      question: "Will the ghostwriter write the entire book?",
      answer:
        "If you want them to. Some clients bring a rough idea and others a detailed outline. We can start wherever you are.",
    },
    {
      question: "Who owns the rights to the finished book?",
      answer:
        "You do. Once you approve the final draft, the copyright is yours and your name goes on the book.",
    },
    {
      question: "Can I stay involved in the writing process?",
      answer:
        "Of course. We check in regularly so the story stays true to your vision, and you have a say in every major decision.",
    },
    {
      question: "What types of fiction do you write?",
      answer:
        "Mystery, romance, fantasy, drama, historical fiction, science fiction and more. Tell us your genre and we will match you with a writer who knows it.",
    },
    {
      question: "Will you help shape the characters and plot?",
      answer:
        "Yes. We help you sharpen personalities, motives and turning points so the story holds together and keeps readers interested.",
    },
    {
      question: "What if I’ve already written part of my book?",
      answer:
        "That works too. We can pick up where you left off, polish what you have or restructure it into a stronger draft.",
    },
    {
      question: "Do you help with publishing after the book is finished?",
      answer:
        "Yes. We can help with editing, formatting and preparing your book for print or digital release, as well as next steps such as self-publishing or approaching agents.",
    },
    {
      question: "Will everything I share stay private?",
      answer:
        "Yes. Your story, notes and personal details stay confidential, and we are happy to sign an NDA.",
    },
  ];

  const testimonials = [
    {
      text: "Had this story half done forever. Inkspire took my ideas and made them so real. Felt like my voice was just way better. Seriously fantastic job!",
      name: "Jason R.",
    },
    {
      text: "Inkspire asked all the right questions and turned my chaos into a real book. Didn’t expect writing to feel this personal!",
      name: "Meera D.",
    },
    {
      text: "Watching my fantasy world come alive with Inkspire was unreal. The tone was spot on and the story was way more creative than I imagined.",
      name: "S.L. Garner",
    },
  ];

  const hero = {
    title: "Open the Door to Your Imagination with Our Fiction",
    highlightedText: "Writing Services in the USA",
    description: (
      <>
        A good story draws readers in from the first page. Fiction writing is more than telling what happened. It invites people into a world only you can see. When you hire our fiction{" "}
        <Link href="/ghost-writing-services">ghostwriter</Link> team, you get writers who bring your characters, themes and plot to life. Our novel writing service covers everything from the first outline to the final draft, so you can focus on the story only you can tell.
      </>
    ),
    bookCover: { title: "Fiction", accent: "Writing" },
  };

  const contact = {
    title: "Get Started on",
    highlightedText: "Your Fiction Book Writing",
    description: "Have a question or a story idea you want to talk through? Send us a message. We love talking about books.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Fiction Writing Services USA | Hire a Fiction Ghostwriter",
        description: "Hire a fiction ghostwriter to turn your idea into a finished novel. Our fiction writing services cover plot, characters, editing and publishing. Free quote.",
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
