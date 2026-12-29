import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/autobiography-writing-assets/autobiography-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/autobiography-writing-assets/autobiography-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/autobiography-writing-assets/autobiography-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function AutobiographyWritingPage() {
  const intro = {
    title: "Real Stories Deserve Real Writers, Not Templates",
    subtitle: "Autobiography Writing Services USA",
    description: (
      <>
        You aren’t hiring a typist. You are hiring someone who understands. Our autobiography writers learn not just your timeline but what it meant to you. We talk through your memories, choose the moments that matter and find the heart of your story. Working with an autobiography{" "}
        <Link href="/ghost-writing-services"> ghostwriter </Link>
        isn’t about dramatizing your life. It is about keeping it honest, clear and personal.
      </>
    ),
    image: ThreeSteps,
    wideImage: true,
    alt: "Autobiography writer in the USA",
  };

  const hiringProcess = {
    leftTagline: "Here’s How We Can Help You",
    leftTitle: "Inkspire Autobiography Writing",
    leftDescription:
      "Our autobiography writing services are built around your goals, whether you want a private family keepsake or a book for the world.",
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Your Autobiography, </span> 
        <br className="md:block hidden" /> Your Way
      </>
    ),
    rightPara: (
      <>
        <span>We turn your memories and notes into one connected, authentic narrative written in your voice.</span>
      </>
    ),
    steps: [
      "We talk through your life and decide what to include.",
      "We turn messy notes and voice memos into chapters that flow.",
      "We write in your tone, not ours.",
      "We prepare your story to share with family, friends or a publisher.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Autobiography Writers",
    title: (
      <>
        Why People Choose to Hire Our
        <span className="text-sage"> Autobiography Writers </span> at Inkspire: A Writer Who Understands You.
      </>
    ),
    description:
      "You don’t need a title or any writing experience. You only need the wish to tell your story the way you lived it. If you are wondering where to find someone to write your life story without making it sound staged, start here. Our writers take the time to get it right.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "A life story keeps surfacing details. If you want to add a memory or rethink how a chapter treats it, we will revise with you.",
      },
      {
        title: "Keepsake-Quality Design",
        description: (
          <>
            A good book deserves a{" "}
            <Link href="/book-cover-design"> cover that feels like you. </Link> Our designers work on layout, typography and photographs so your autobiography looks as personal as it reads.
          </>
        ),
      },
      {
        title: "Writers Who Ask Good Questions",
        description:
          "We pair you with a writer who can interview you with care, organize decades of memories and keep each chapter moving.",
      },
    ],
  };

  const features = {
    title: (
      <>
        What Happens When You Work with Our{" "}
        <span className="text-sage"> Autobiography Writers</span>
      </>
    ),
    description:
      "Your life story deserves care, purpose and the right words. Here is what we do.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Handle Everything",
        description:
          "You bring the memories, and we take care of writing, editing and shaping the chapters, with your voice leading the way.",
      },
      {
        icon: Icon2,
        title: "No Surprise Costs Later",
        description:
          "We agree on the scope and give you a clear quote before we begin, so you know what you are paying for.",
      },
      {
        icon: Icon3,
        title: "We Make Sure It Feels Right",
        description:
          "Every sentence should sound like something you would say. We polish your writing without polishing you out of it.",
      },
      {
        icon: Icon4,
        title: "It’s About the People Reading It",
        description:
          "This isn’t a list of events. We think about who will read your book, so it connects with them and stays with them.",
      },
    ],
  };

  const faqs = [
    {
      question:
        "Can I work with an autobiography writer USA-based if I live outside the country?",
      answer:
        "Yes. We work with clients around the world. As long as we can talk by Zoom or email, we can write your story together.",
    },
    {
      question:
        "How do I know if I need an autobiography ghostwriter or if I can do it myself?",
      answer:
        "If you have the story but not the time, writing skills or patience to get it down, a ghostwriter makes the process faster and easier.",
    },
    {
      question: "How involved will I be in the writing process?",
      answer:
        "As involved as you need to be. We ask questions, share drafts for your feedback and keep your voice front and center.",
    },
    {
      question: "How long does the full writing process usually take?",
      answer:
        "It depends on the detail involved and how quickly you can give input. Writing and editing usually takes 3 to 6 months.",
    },
    {
      question:
        "What if I’m not a good storyteller or don’t remember everything?",
      answer:
        "You don’t have to. Simple questions help bring memories back, and we help you fill the gaps. The writing is our part.",
    },
    {
      question: "Can I choose the writer I want to work with?",
      answer:
        "Yes. We will introduce you to writers from our team so you can choose someone who suits your tone and vision.",
    },
    {
      question: "Do you offer publishing help once the book is finished?",
      answer:
        "Yes. We can help you self-publish or submit to a traditional publisher, and we will walk you through each option.",
    },
    {
      question: "Will my story stay private and confidential?",
      answer:
        "Yes. What you share stays between you and our team, and we can sign an NDA if you wish.",
    },
    {
      question: "How much does it cost to hire an autobiography writer?",
      answer:
        "Pricing depends on the length and complexity of your book. We give you a clear quote after the first consultation.",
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
    image: HeroBooks,
    title: "Autobiography Writing Services:",
    highlightedText: "Work with a Trusted Writer to Tell Your Story",
    description: (
      <>
        Not everyone has time to sit down and write a life story. Maybe you have started and found it hard to keep going, or the words don’t come out the way you want. That is where we help.{" "}
        <Link href="/"> At Inkspire, </Link> our autobiography writers listen, ask the right questions and turn your memories into a heartfelt book that sounds like you.
      </>
    ),
    bookCover: { title: "Autobiography", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Get Started on",
    highlightedText: "Your Autobiography",
    description: "Have a question or an idea you want to talk through? Send us a message, and we will help you plan your autobiography.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Autobiography Writing Services USA | Inkspire",
        description: "Hire an autobiography writer to tell your life story in your own voice. Our autobiography writing services include interviews, writing and editing. Free quote.",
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
