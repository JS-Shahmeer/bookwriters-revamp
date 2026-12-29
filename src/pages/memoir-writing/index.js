import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/memoir-writing-assets/memoir-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/memoir-writing-assets/memoir-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/memoir-writing-assets/memoir-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";

export default function MemoirWritingPage() {
  const intro = {
    title: "A Memoir Ghostwriter Who Truly Understands",
    subtitle: "Hire a memoir writer who brings your memories to the page.",
    description:
      "If you are looking for a memoir ghostwriter who listens, understands your story and respects your voice, you are in the right place. We don’t just take notes and start typing. We collaborate, suggest, revise and check in so you always feel heard. Whether you have written 50 pages or nothing yet, we are with you from outline to final draft.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Memoir ghostwriting",
  };

  const hiringProcess = {
    leftTagline: "Memoir Writer for Hire: How We Help",
    leftTitle: "Inkspire Memoir Ghostwriting Services",
    leftDescription:
      "This isn’t about adding drama or filler. It is about putting your story on the page in a way that feels true.",
    rightTagline: "Ghostwriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Turning Your Life</span>
        <br className="md:block hidden" /> Story into a Compelling Memoir
      </>
    ),
    rightPara: (
      <>
        <span>
          We turn your memories and experiences into a personal, polished manuscript that is ready to publish.
        </span>
      </>
    ),
    steps: [
      "Shaping raw memories into a complete book",
      "Capturing your tone, voice and emotion",
      "Avoiding clichés and exaggeration",
      "Keeping it personal, never preachy",
      "Delivering a clean manuscript for agents or self-publishing",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Memoir Writers",
    title: (
      <>
        Why People Choose Our
        <span className="text-sage"> Memoir Writing Services </span> and Put Real Life into Your Story.
      </>
    ),
    description:
      "Most of our memoir clients are not writers. They are parents, caregivers, business owners, survivors and quiet achievers with a story they want to share. Our memoir writers work with people from many walks of life. Every memoir is different, so we shape the process around you and your story.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Memories come back in pieces. If you remember something new or want to soften a chapter, we will revise it with you.",
      },
      {
        title: "Thoughtful Book Design",
        description:
          "Your memoir deserves a cover and layout that feel personal. We design around your photos, period and tone.",
      },
      {
        title: "Writers Who Listen",
        description:
          "We pair you with a memoir writer who is patient with difficult moments and careful to keep your voice intact.",
      },
    ],
  };

  const features = {
    title: (
      <>
        How Our{" "}
        <span className="text-sage"> Memoir Ghostwriting Services </span> Work
      </>
    ),
    description:
      "Writing your life story isn’t about fancy language. It is about truth, so we keep the process simple, honest and built around you.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First ",
        description:
          "You talk and we listen. We start with your memories, not with a rigid outline or pressure.",
      },
      {
        icon: Icon2,
        title: "We Build the Structure Together",
        description:
          "We shape your story so it makes sense to readers, with you involved at every step.",
      },
      {
        icon: Icon3,
        title: "We Write in Your Voice",
        description:
          "We write in your tone and rhythm. This isn’t our book. It is yours.",
      },
      {
        icon: Icon4,
        title: "Polished Final Draft",
        description:
          "We edit and refine until your story reads at its best: clean, clear and ready for readers.",
      },
    ],
  };

  const faqs = [
    {
      question: "Do I need to be a good writer to start?",
      answer: "No. You only need the story. We help you shape it, step by step.",
    },
    {
      question: "How involved will I be in the process?",
      answer:
        "As much or as little as you like. Some clients send voice notes and others prefer weekly calls. We adapt to you.",
    },
    {
      question: "What’s the difference between a memoir and an autobiography?",
      answer:
        "An autobiography usually covers your whole life, while a memoir focuses on a theme or a period. We can help you choose which suits your story.",
    },
    {
      question: "Can I review and change what you write?",
      answer:
        "Always. You stay in control, and nothing is final until you approve it.",
    },
    {
      question: "How long does it take to complete a memoir?",
      answer:
        "It depends on your material and how involved you want to be. Most memoirs take around 4 to 6 months.",
    },
    {
      question: "Can you help if I’ve already started writing?",
      answer:
        "Absolutely. We can work from your drafts, notes or voice recordings.",
    },
    {
      question: "Will the book sound like me or like someone else wrote it?",
      answer:
        "It should sound like you. We study your voice carefully and keep it on every page.",
    },
    {
      question: "What happens after the writing is done?",
      answer:
        "You receive a clean, edited manuscript that is ready for publishing. We can also bring in editors and designers or help with publishing if needed.",
    },
    {
      question: "Is everything we share confidential?",
      answer:
        "Yes. What you tell us stays with us. Your story, your rights and your privacy are respected.",
    },
  ];

  const testimonials = [
    {
      text: "I never thought I would write a book, but the way they listened and pulled my story together made it feel natural. I cried when I read the first draft. It just sounded like me.",
      name: "Mariam A.",
    },
    {
      text: "My mom always wanted her life story told. I didn’t know where to start. Inkspire made it feel simple and respectful. We now have a book we’re proud to share with family.",
      name: "Daniel S.",
    },
    {
      text: "Writing about my childhood trauma wasn’t easy, but the writer made me feel safe and heard. They didn’t try to fix anything. They just helped me say it right.",
      name: "Rani H.",
    },
    {
      text: "I had journals, voice notes, and random memories. They helped me structure all of that into a real book. It’s the most honest thing I’ve ever put out into the world.",
      name: "Thomas L.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Memoir Writing Services That Tell Your Story with Honest",
    highlightedText: "Emotion and Words That Sound Like You",
    description: "You may not think of yourself as a writer, yet you may have a story worth telling. Whether it is a story of loss, triumph, change or survival, our memoir ghostwriting team captures your voice, your moments and your message, without pressure or confusing steps.",
    bookCover: { title: "Memoir", accent: "Writing" },
  };

  const contact = {
    image: FormBooks,
    title: "Let’s Put",
    highlightedText: "Your Story Into Words",
    description: "Tell us what happened. Our memoir ghostwriters will help you turn it into a book, with the honesty and care a story like yours deserves.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Memoir Writing Services USA | Hire a Memoir Ghostwriter",
        description: "Turn your memories into a moving memoir. Our memoir writing services pair you with a memoir ghostwriter who captures your voice honestly. Free quote.",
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
