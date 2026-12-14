import StudioServicePage from "@/components/more-services/StudioServicePage";
import FeatureImage from "../../../public/more-services-page-assets/ebookmarketing-page-assets/section-two/13.webp";
import StatementImage from "../../../public/more-services-page-assets/ebookmarketing-page-assets/section-two/section-two-left-img.webp";
import FaqImage from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";
import Link from "next/link";

export default function EbookMarketingPage() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We start by understanding your book and who it’s meant for. We identify the best way to position your ebook by reviewing a sample and learning about your goals.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We create a simple ebook marketing plan that includes timelines, channels, and clear objectives, so you always know what’s coming next.",
    },
    {
      number: "03",
      title: "Launch Setup",
      description:
        "We prepare everything before the official push begins. This ensures that your ebook is ready to shine on release day.",
    },
    {
      number: "04",
      title: "Live Promotion",
      description:
        "We launch your campaigns, connect your ebook with the right platforms, and make sure it appears where your readers are looking.",
    },
    {
      number: "05",
      title: "Monitor & Improve",
      description:
        "Ebook marketing doesn’t stop once the campaign is live. We track performance, analyze sales, and adjust strategies.",
    },
  ];

  const faqItems = [
    {
      question: "How do you help my ebook stand out in a crowded market?",
      answer:
        "We focus on understanding your book, your audience, and your goals. By combining tailored campaigns with targeted placements, we make sure your ebook finds readers who will truly engage with it.",
    },
    {
      question:
        "Can you reach readers in both the US and international markets?",
      answer:
        "Yes. While we specialize in ebook marketing USA, our strategies can expand globally if your book has international appeal, and we make sure that it reaches the right audience wherever they are.",
    },
    {
      question: "How do you track the success of marketing campaigns?",
      answer:
        "We continuously monitor metrics like clicks, downloads, and engagement. This data helps us improve campaigns in real time to improve visibility and sales for your ebook.",
    },
    {
      question:
        "What makes your ebook marketing approach different from others?",
      answer:
        "We treat each ebook as unique. Every plan is customized with the story, genre, and audience in mind, giving your book a personal touch that stands out.",
    },
    {
      question: "Is marketing your ebook difficult?",
      answer:
        "No, we guide you step by step, explaining everything in simple terms. You can focus on writing while we handle promotion and ensure a stress-free experience.",
    },
  ];

  const hero = {
    accents: ["Ebook", "a Reality"],
    eyebrow: "Strategic Ebook Marketing",
    title: "Helping Your Ebook Find Its Readers Effortlessly ",
    highlight: " and Make Your Dream a Reality",
    points: [
      "We make ebook marketing stress-free.",
      "We connect your book with the right audience",
      "We plan, launch, and monitor every campaign",
      "We adapt strategies as your readership grows",
      "Monthly reporting and improvements",
    ],
    background: "/more-services-page-assets/ebookmarketing-page-assets/hero-section/11.webp",
  };

  const statement = {
    image: StatementImage,
    imageAlt: "Book mockup showing front cover, spine and back cover",
    cta: "Promote My Ebook",
    badge: "Got a brilliant idea but no time to pen it down? We've got your back.",
    heading: "Partner With the Best Ebook Marketing Team in the USA",
    subheading: "Professional Ebook Marketing Services That Help Your Book Find Readers",
    body: (
      <>
        <Link href="/ebook-writing-services"> Every book </Link> carries a part of
        you, your ideas, your voice, your effort. But in a world full of
        ebooks, even the most amazing stories can get lost if nobody sees
        them. That is where our ebook marketing services step in. We help
        your <Link href="/book-marketing"> book connect </Link> with
        readers who truly care by using smart strategies and creative
        approaches that make your story stand out, get noticed, and be
        shared and remembered. Working with us isn’t just about running
        campaigns; it's about building a lasting partnership. It’s about
        having a partner who treats your book the way you do. We craft
        plans that are personal, trackable, and built to get results.
      </>
    ),
  };

  const feature = {
    image: FeatureImage,
    imageAlt: "ebook marketing usa",
    badge: "Top Ebook Marketing in the USA",
    heading: "Professional",
    highlight: " Ebook Marketing Services Online",
    paragraphs: [
      <>
        Publishing your ebook is just the beginning. Then, the real
        challenge is making sure that it reaches the readers who will
        truly appreciate it. Our ebook marketing services in the USA guide
        you step by step, connect you with the right audience, and give
        your book the visibility it deserves. We take the guesswork out of
        promotion so you can focus on <Link href="/"> writing your </Link>{" "}
        next masterpiece.
      </>,
      "Every ebook is special, and we treat it that way. From targeted ad campaigns to social media outreach and email promotions, we come up with strategies that fit your story and your audience. Our team ensures that your ebook is noticed, shared, and remembered.",
      "Partnering with a skilled ebook marketing agency means that you will have a dedicated team working to grow your readership and boost sales. We simplify the process, keep campaigns running smoothly, and adapt strategies as your audience expands. Your ebook will find its readers and achieve the impact it was meant to make with our marketing help.",
    ],
  };

  const workflow = {
    heading: "Our",
    highlight: " Ebook Marketing Process in Five Steps",
    intro: (
      <>
        Every successful ebook launch starts with an organized approach.
        Our process is <Link href="/book-illustrator"> designed to </Link> guide your book from preparation to
        promotion, and to make sure that every detail is covered. We focus
        on understanding your story, reaching the right readers, and
        continuously improving strategies.
      </>
    ),
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "Marketing an ebook can feel like stepping into a whole new world. We have gathered some questions that authors often ask, so you can understand how our team works and what to expect. Every answer is designed to give clarity and help you feel confident in your ebook’s journey.",
    image: FaqImage,
    items: faqItems,
  };

  const contact = {
    title: "Let’s Promote ",
    highlight: " Your Ebook Together",
    description: "Your story deserves more than just publication. It deserves readers who care about it and value it. Partner with our ebook marketing agency and let us take your book to the next level.",
    note: "Let’s hear your ideas. Consultation is on us!",
  };

  return (
    <StudioServicePage
      service="Ebook Marketing"
      meta={{
        title: "Best Ebook Marketing in the USA for your Creative Stories",
        description: "Boost your book’s reach with professional ebook marketing. Our expert team helps your ebook find readers and drive lasting engagement.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
