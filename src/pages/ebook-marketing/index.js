import StudioServicePage from "@/components/more-services/StudioServicePage";
import IntroSet from "../../../public/more-services-page-assets/ebookmarketing-page-assets/illustrations/marketing-intro-set.webp";
import ThreeSteps from "../../../public/more-services-page-assets/ebookmarketing-page-assets/illustrations/marketing-three-steps.webp";
import PromoSet from "../../../public/more-services-page-assets/ebookmarketing-page-assets/illustrations/marketing-promo-set.webp";
import Link from "next/link";

export default function EbookMarketingPage() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We start by understanding your book and who it is for. We review a sample and learn your goals to decide how best to position it.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We create a simple ebook marketing plan with timelines, channels and clear goals, so you always know what is next.",
    },
    {
      number: "03",
      title: "Launch Setup",
      description:
        "We prepare everything before the push begins, so your ebook is ready for release day.",
    },
    {
      number: "04",
      title: "Live Promotion",
      description:
        "We launch your campaigns on the right platforms and make sure your ebook appears where readers are looking.",
    },
    {
      number: "05",
      title: "Monitor & Improve",
      description:
        "We keep tracking performance after launch, study sales and adjust the strategy.",
    },
  ];

  const faqItems = [
    {
      question: "How do you help my ebook stand out in a crowded market?",
      answer:
        "We start with your book, your audience and your goals, then combine tailored campaigns with targeted placements to reach readers likely to enjoy it.",
    },
    {
      question:
        "Can you reach readers in both the US and international markets?",
      answer:
        "Yes. We specialize in ebook marketing in the USA and can expand internationally if your book has wider appeal.",
    },
    {
      question: "How do you track the success of marketing campaigns?",
      answer:
        "We monitor clicks, downloads and engagement, then use that data to improve campaigns as they run.",
    },
    {
      question:
        "What makes your ebook marketing approach different from others?",
      answer:
        "We treat each ebook individually. Every plan is shaped around its story, genre and audience.",
    },
    {
      question: "Is marketing your ebook difficult?",
      answer:
        "It does not have to be. We guide you step by step in plain terms, so you can focus on writing while we handle promotion.",
    },
  ];

  const hero = {
    accents: ["Ebook", "a Reality"],
    eyebrow: "Strategic Ebook Marketing",
    title: "Helping Your Ebook Find Its Readers ",
    highlight: " and Make Your Dream a Reality",
    points: [
      "Ebook marketing without the stress.",
      "We connect your book with the right audience",
      "We plan, launch, and monitor every campaign",
      "We adapt strategies as your readership grows",
      "Monthly reporting and improvements",
    ],
    background: "/more-services-page-assets/ebookmarketing-page-assets/hero-section/11.webp",
  };

  const statement = {
    image: IntroSet,
    wideImage: true,
    imageAlt: "Ebook covers beside a tablet store listing with rising sales",
    cta: "Promote My Ebook",
    badge: "Published your ebook and waiting for readers? We’ve got your back.",
    heading: "Partner with an Ebook Marketing Team in the USA",
    subheading: "Ebook Marketing Services That Help Readers Find Your Book",
    body: (
      <>
        <Link href="/ebook-writing-services"> Every book </Link> carries your ideas, your voice and your effort. But with so many ebooks available, even a wonderful story can get lost. Our ebook marketing services help your <Link href="/book-marketing"> book connect </Link> with readers who care, using smart and creative strategies that get it noticed, shared and remembered. Effective ebook promotion starts with knowing where your readers browse, which categories fit your book and when to run a launch. We do more than run campaigns. We build a lasting partnership, with plans that are personal, trackable and focused on results.
      </>
    ),
  };

  const feature = {
    image: PromoSet,
    wideImage: true,
    imageAlt: "Ebook marketing in the USA",
    badge: "Ebook Marketing in the USA",
    heading: "Professional",
    highlight: " Ebook Marketing Services Online",
    paragraphs: [
      <>
        Publishing your ebook is only the start. The real challenge is reaching the readers who will enjoy it. Our ebook marketing services guide you step by step, connect you with the right audience and improve your book’s visibility. We take the guesswork out of promotion so you can focus on <Link href="/"> writing your </Link>{" "}
        next masterpiece.
      </>,
      "Every ebook is different, and we treat it that way. From targeted ads to social media outreach and email promotions, we build a strategy that fits your story and your audience.",
      "With an ebook marketing agency beside you, a dedicated team works to grow your readership and sales. We keep campaigns running smoothly and adapt the plan as your audience grows.",
    ],
  };

  const workflow = {
    heading: "Our",
    highlight: " Ebook Marketing Process in Five Steps",
    intro: (
      <>
        A good ebook launch starts with an organized plan. Our process is <Link href="/book-illustrator"> designed to </Link> take your book from preparation to promotion without missing details, and we keep refining as results come in.
      </>
    ),
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "Ebook marketing can feel like a new world. These are the questions authors ask us most, so you know how we work and what to expect.",
    items: faqItems,
  };

  const contact = {
    title: "Let’s Promote ",
    highlight: " Your Ebook Together",
    description: "Your story deserves more than publication. It deserves readers who value it. Partner with our ebook marketing agency and take your book further.",
    note: "Tell us your ideas. The consultation is free.",
  };

  return (
    <StudioServicePage
      service="Ebook Marketing"
      meta={{
        title: "Ebook Marketing Services in the USA | Inkspire",
        description: "Ebook marketing services and ebook promotion that help your book find readers: targeted ads, email and social outreach, launch planning and reports.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      whyImage={ThreeSteps}
      why={{
        title: "Promotion That",
        accent: "Fits Your Ebook",
        text: "Ebook readers browse, compare and decide quickly. We shape your listing, messaging and campaigns around how your audience finds books online, then adjust the plan as results come in.",
      }}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
