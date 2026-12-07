import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/autobiography-writing-assets/hero-section/33.webp";

export default function AutobiographyWritingPage() {
  const intro = {
    title: "Real Stories Deserve Real Writers, Not Templates",
    subtitle: "Autobiography Writing Services USA",
    description: (
      <>
        You’re not hiring a typist. You’re hiring someone who gets it. Hire
        autobiography writer from our team who will work with you to understand
        not just the timeline, but the meaning behind it. We’ll talk through
        your memories, pick out the parts that matter, and help you find the
        heart of your story. If you’re looking for an autobiography{" "}
        <Link href="/ghost-writing-services"> ghostwriter, </Link>
        this isn’t about dramatizing your life. It’s about keeping it honest,
        clear, and deeply personal.
      </>
    ),
    image: ImgRight,
    alt: "autobiography writer usa",
  };

  const hiringProcess = {
    leftTagline: "Here’s How We Can Help You",
    leftTitle: "Nexell Autobiography Writing",
    leftDescription:
      "Our autobiography writing services USA are designed to fit your needs, whether you want a private keepsake or a book for the world to read.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Your Autobiography, </span> 
        <br className="md:block hidden" /> Your Way
      </>
    ),
    rightPara: (
      <>
        <span>We transform your memories and notes into a cohesive, authentic narrative written entirely in your voice.</span>
      </>
    ),
    steps: [
      "We will talk through your life and figure out what to include.",
      "We will turn messy notes or voice memos into chapters that flow.",
      "We will write every sentence in your tone, not ours.",
      "We will get your story ready to share with family, friends, or even a publisher.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Us ",
    title: (
      <>
        Why People Trust to Hire
        <span className="text-sage"> Autobiography Writer USA </span> at Nexell
        - Your Own Private Writer Who Gets It.
      </>
    ),
    description:
      "You don’t need to have a title in mind. You don’t need a writing background. You just need to want to tell your story the way you lived it. If you’re searching for an autobiography writer for hire, or wondering, “Where can I find someone to write my life story without making it sound fake?”, then this is where to start. Our writers take the time to get it right, and we don’t rush the process.",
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
            A great book deserves a{" "}
            <Link href="/book-cover-design"> cover that grabs attention. </Link> Our design team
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
        What Happens When You Work With Our{" "}
        <span className="text-sage"> Autobiography Writer USA</span>
      </>
    ),
    description:
      "Because your life story deserves care, purpose, and the right words to bring it to life. Here’s what we do.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Handle Everything",
        description:
          "You’ve got the memories, we’ve got the tools. We’ll take care of writing, editing, and shaping the chapters with your voice leading the way.",
      },
      {
        icon: Icon2,
        title: "No Extra Spending Down the Line",
        description:
          "Good stories don’t need big budgets. We write with your readers in mind from day one. That way, your book is already something people want to read and share.",
      },
      {
        icon: Icon3,
        title: "We Make Sure It Feels Right",
        description:
          "Every sentence should sound like something you’d say. Our writers and editors don’t polish your voice out of the story—they help it shine.",
      },
      {
        icon: Icon4,
        title: "It’s About the People Reading It",
        description:
          "This isn’t a list of events. It’s a connection. We spend time understanding who will read your book so we can write something that sticks with them.",
      },
    ],
  };

  const faqs = [
    {
      question:
        "Can I work with an autobiography writer USA-based if I live outside the country?",
      answer:
        "Yes. We work with clients from all over the world. As long as we can talk over Zoom or email, we can write your story together, no matter where you are.",
    },
    {
      question:
        "How do I know if I need an autobiography ghostwriter or if I can do it myself?",
      answer:
        "If you have the story but not the time, writing skills, or patience to get it all down, hiring a ghostwriter makes the process faster and easier. We help shape your ideas into a complete, polished book.",
    },
    {
      question: "How involved will I be in the writing process?",
      answer:
        "You’ll be involved every step of the way. We’ll ask questions, get your feedback on drafts, and make sure your voice is always front and center. It’s your story—we just help write it.",
    },
    {
      question: "How long does the full writing process usually take?",
      answer:
        "It depends on how detailed your story is and how quickly you provide input. On average, writing and editing an autobiography takes 3 to 6 months.",
    },
    {
      question:
        "What if I’m not a good storyteller or don’t remember everything?",
      answer:
        "You don’t have to remember every detail. We’ll guide you through the process with simple questions and help you fill in the blanks. You don’t need to be a writer—we’ve got that part covered.",
    },
    {
      question: "Can I choose the writer I want to work with?",
      answer:
        "Absolutely. We’ll introduce you to a few of our experienced autobiography writers so you can pick someone who understands your tone and vision.",
    },
    {
      question: "Do you offer publishing help once the book is finished?",
      answer:
        "Yes. After the writing is done, we can help you publish your book—whether it’s self-publishing or submitting to a traditional publisher. We’ll walk you through each option.",
    },
    {
      question: "Will my story stay private and confidential?",
      answer:
        "Always. Everything you share with us stays between you and your writer. We also sign NDAs if needed.",
    },
    {
      question: "How much does it cost to hire an autobiography writer?",
      answer:
        "Pricing depends on the length and complexity of your book. We offer clear quotes after our first consultation.",
    },
  ];

  const testimonials = [
    {
      text: "Had this story half done forever. Nexell took my ideas and made them so real. Felt like my voice was just way better. Seriously fantastic job!",
      name: "Jason R.",
    },
    {
      text: "Nexell asked all the right questions and turned my chaos into a real book. Didn’t expect writing to feel this personal!",
      name: "Meera D.",
    },
    {
      text: "Watching my fantasy world come alive with Nexell was unreal. The tone was spot on and the story was way more creative than I imagined.",
      name: "S.L. Garner",
    },
  ];

  const hero = {
    title: "Work With a Trusted",
    highlightedText: "Autobiography Writer USA to Tell Your Story Your Way",
    description: (
      <>
        We know that not everyone has the time to sit down and write their
        life story. Maybe you’ve started, but yes, it’s hard to keep
        going. Or perhaps the words don’t come out exactly the way you
        want. That’s where we play our part.{" "}
        <Link href="/"> At Nexell, </Link> we have a real and creative
        autobiography writer USA who knows how to listen, ask the right
        questions, and turn your memories into something that’s
        heart-touching. You will get a book that sounds like you.
      </>
    ),
    bookCover: { title: "Autobiography", accent: "Writing" },
  };

  const contact = {
    title: "Get Started on",
    highlightedText: "Your Fiction Book Writing",
    description: "Got questions or ideas you want to talk about? We are here to make publishing and promoting your book a piece of cake. Just reach out because we love talking books!",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Autobiography Writing Services USA | Nexell Book Writing",
        description: "Your life story deserves to be told honestly and beautifully. Our autobiography writers preserve your voice, your truth & your legacy raw, unfiltered and unforgettable.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Grid of bestselling autobiographies" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
