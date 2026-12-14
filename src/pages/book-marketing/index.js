import StudioServicePage from "@/components/more-services/StudioServicePage";
import FeatureImage from "../../../public/more-services-page-assets/bookmarketing-page-assets/section-two/10.webp";
import StatementImage from "../../../public/more-services-page-assets/bookmarketing-page-assets/section-two/section-two-left-img.webp";
import FaqImage from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";
import Link from "next/link";

export default function BookMarketingPage() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We start by reading a sample of your book and getting to know who you want to reach.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We map out a step-by-step promotion plan with realistic timelines to keep everything organized.",
    },
    {
      number: "03",
      title: "Launch Setup",
      description:
        "We get everything ready before the release day, from eye-catching ads to engaging pages.",
    },
    {
      number: "04",
      title: "Live Promotion",
      description:
        "Once the plan kicks off, we run campaigns across various channels to make sure that your book is seen.",
    },
    {
      number: "05",
      title: "Monitor & Improve",
      description:
        "We keep a close eye on sales and feedback and adjust the campaign each month to keep momentum going and maximize the reach.",
    },
  ];

  const faqItems = [
    {
      question: "What do the book marketing services include?",
      answer:
        "We do targeted ads, review outreach, email funnels, and marketplace placement so your book reaches readers who care. Just name what you need, and we are ready.",
    },
    {
      question: "How soon should I start marketing before launch?",
      answer:
        "We suggest you start early. A plan that is started 8-12 weeks before launch builds momentum and gives time to grow interest.",
    },
    {
      question: "Can you promote books outside the USA?",
      answer:
        "Yes. Our focus is on book marketing USA, but we add international reach when the plan calls for it.",
    },
    {
      question: "Do you handle both ebooks and print books?",
      answer:
        "Yes. We prepare campaigns that work for ebooks and for physical books in stores or online.",
    },
    {
      question: "How much do book marketing services cost?",
      answer:
        "Costs differ by the scope of work. We give a clear quote after a short discovery call and a look at your goals.",
    },
    {
      question: "Will I see reports during the campaign?",
      answer:
        "Yes. We send simple monthly reports and explain what we will change next and why to keep results growing.",
    },
  ];

  const hero = {
    accents: ["Marketing", "Stand Out Everywhere"],
    eyebrow: "Your Story in the Spotlight",
    title: "Book Marketing Services ",
    highlight: " to Make Your Book Stand Out Everywhere",
    points: [
      "Top-shelf launch planning.",
      "Targeted ads and reader lists.",
      "Reviews outreach and influencer marketing support.",
      "Email funnels that convert interested readers.",
      "Tracking of sales and monthly reports.",
    ],
    background: "/more-services-page-assets/bookmarketing-page-assets/hero-section/9.webp",
  };

  const statement = {
    image: StatementImage,
    imageAlt: "Stack of marketed hardcover books",
    cta: "Market My Book",
    badge: "Got a brilliant idea but no time to pen it down? We've got your back.",
    heading: "Best Book Marketing Services that Make Your Book Visible to the World Out There",
    subheading: "We help your book meet the right people. We create a path from your manuscript to a constant chorus of readers.",
    body: (
      <>
        <Link href="/"> Your book </Link> is worth way more than just ink
        on pages. It’s the voice of your heart poured into every page with
        care. But the fact is, even the best stories can quietly fade away
        if they don’t reach the right people. This is where our book
        marketing agency steps in and works with you to create a
        successful plan that not only
        <Link href="/ebook-marketing"> promotes your book </Link> but also
        brings it to life in the minds of readers all over the world. Our
        book marketing services USA are designed to help authors like you
        connect with the right readers, stand out in a bursting market,
        and turn pages into endless possibilities.
      </>
    ),
  };

  const feature = {
    image: FeatureImage,
    imageAlt: "book marketing services",
    badge: "Why Choose Nexell Book Marketing Services",
    heading: "Professionals that Provide Real Results,",
    highlight: " Not Fancy Words",
    paragraphs: [
      "Our promise is plain. We will help your book get noticed by the right readers and keep it selling after the launch. We act as an engine behind your launch. All the hard work will be done by us. We will keep opening doors for you while you walk into the spotlight.",
      "We customize marketing campaigns to the book and the audience. Paid ads reach new readers. Email and social work the generous crowd. Reviews and influencers provide trust. Each plan aims to turn a look into an interesting read.",
      "Authors usually tell us that they tried random posts and hopeful tweets that never last. But here we make a plan that sticks and drives real results. First, we pick the readers who are likely and interested to notice. Then, we place your book where those readers shop and talk. Our approach mixes smart ads, reader outreach, and real voices that pass the book along. We call that approach our best book marketing services, where we plan each step with care.",
    ],
  };

  const workflow = {
    heading: "Book Marketing USA",
    highlight: "Reach Readers Coast to Coast",
    intro: "We know exactly how to place your book in physical stores and online shelves, so that people find it and open it by choice. We treat your book like a person with a life to live, as we aim for steady interest, not a single spike.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "The process can feel overwhelming if this is the first time you’re stepping into marketing. Even if it’s not, here is what other writers ask before they start working with us. We have already answered them, so you don’t have to make extra effort.",
    image: FaqImage,
    items: faqItems,
  };

  const contact = {
    title: "Ready to put your book",
    highlight: "  where readers can find it?",
    description: "Let’s make a plan that suits your book and your life. We are here to customize our services to fit your book’s unique personality, from social media campaigns and press releases to influencer outreach and online ads.",
    note: "Get started with the best book marketing services today - Proven results with absolute transparency.",
  };

  return (
    <StudioServicePage
      service="Book Marketing"
      meta={{
        title: "Book Marketing Services USA | Nexell Book Writing",
        description: "Get your book in front of the right readers. Our book marketing experts handle Amazon SEO, social promotion & launch strategy to maximize your sales and visibility.",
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
