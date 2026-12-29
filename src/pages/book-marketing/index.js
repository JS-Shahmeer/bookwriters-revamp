import StudioServicePage from "@/components/more-services/StudioServicePage";
import IntroSet from "../../../public/more-services-page-assets/bookmarketing-page-assets/illustrations/book-marketing-intro-set.webp";
import ThreeSteps from "../../../public/more-services-page-assets/bookmarketing-page-assets/illustrations/book-marketing-three-steps.webp";
import AdSet from "../../../public/more-services-page-assets/bookmarketing-page-assets/illustrations/book-marketing-ad-set.webp";
import Link from "next/link";

export default function BookMarketingPage() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We start by reading a sample of your book and learning who you want to reach.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We map out a step-by-step promotion plan with realistic timelines.",
    },
    {
      number: "03",
      title: "Launch Setup",
      description:
        "We prepare everything before release day, from ads to landing pages.",
    },
    {
      number: "04",
      title: "Live Promotion",
      description:
        "Once the plan starts, we run campaigns across several channels to get your book seen.",
    },
    {
      number: "05",
      title: "Monitor & Improve",
      description:
        "We watch sales and feedback and adjust the campaign each month to keep momentum going.",
    },
  ];

  const faqItems = [
    {
      question: "What do the book marketing services include?",
      answer:
        "Targeted ads, review outreach, email funnels and marketplace placement, so your book reaches readers who care. Tell us what you need.",
    },
    {
      question: "How soon should I start marketing before launch?",
      answer:
        "Early is best. A plan started 8 to 12 weeks before launch gives interest time to build.",
    },
    {
      question: "Can you promote books outside the USA?",
      answer:
        "Yes. Our focus is book marketing in the USA, and we add international reach when the plan calls for it.",
    },
    {
      question: "Do you handle both ebooks and print books?",
      answer:
        "Yes. We plan campaigns for ebooks and for print books sold in stores or online.",
    },
    {
      question: "How much do book marketing services cost?",
      answer:
        "Cost depends on the scope. After a short discovery call about your goals, we give you a clear quote.",
    },
    {
      question: "Will I see reports during the campaign?",
      answer:
        "Yes. We send simple monthly reports and explain what we plan to change next and why.",
    },
  ];

  const hero = {
    accents: ["Marketing", "Stand Out Everywhere"],
    eyebrow: "Your Story in the Spotlight",
    title: "Book Marketing Services ",
    highlight: " to Make Your Book Stand Out Everywhere",
    points: [
      "Thoughtful launch planning.",
      "Targeted ads and reader lists.",
      "Review outreach and influencer support.",
      "Email funnels that convert interested readers.",
      "Tracking of sales and monthly reports.",
    ],
    background: "/more-services-page-assets/bookmarketing-page-assets/hero-section/9.webp",
  };

  const statement = {
    image: IntroSet,
    wideImage: true,
    imageAlt: "Book covers beside a phone promotion and an ebook sales chart",
    cta: "Market My Book",
    badge: "Book written but not yet noticed? We’ve got your back.",
    heading: "Book Marketing Services That Help Readers Discover Your Book",
    subheading: "We help your book meet the right people and build a path from your manuscript to a growing readership.",
    body: (
      <>
        <Link href="/"> Your book </Link> is more than ink on pages. It carries your voice. Yet even great stories can fade if they never reach the right people. Our book marketing team works with you on a plan that not only
        <Link href="/ebook-marketing"> promotes your book </Link> but also brings it to life for readers. Good book promotion starts with knowing exactly who your readers are and where they spend their time. Our book marketing services in the USA help authors connect with their audience and stand out in a crowded market.
      </>
    ),
  };

  const feature = {
    image: AdSet,
    wideImage: true,
    imageAlt: "Book marketing services",
    badge: "Why Choose Inkspire Book Marketing Services",
    heading: "A Practical Plan Built on Real Work,",
    highlight: " Not Fancy Words",
    paragraphs: [
      "Our promise is simple. We work to get your book noticed by the right readers and to keep interest going after launch. We handle the campaign work behind the scenes so you can focus on your readers and your next book.",
      "We tailor each campaign to the book and its audience. Paid ads reach new readers, email and social media keep your community engaged, and reviews and influencers build trust. Each part is there to turn a glance into a read.",
      "Many authors tell us they tried random posts and hopeful tweets that didn’t last. We build a steady plan instead. First we identify the readers most likely to be interested. Then we put your book where they shop and talk, using targeted ads, reader outreach and genuine recommendations.",
    ],
  };

  const workflow = {
    heading: "Book Marketing USA",
    highlight: "Reach Readers Coast to Coast",
    intro: "We plan how your book appears in online stores and, where it fits, physical ones, so people can find it and choose it. We aim for steady interest, not a single spike.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "Marketing can feel overwhelming, whether it is your first campaign or not. Here are the questions authors ask us most.",
    items: faqItems,
  };

  const contact = {
    title: "Ready to put your book",
    highlight: "  where readers can find it?",
    description: "Let’s make a plan that suits your book and your life, from social media campaigns and press releases to influencer outreach and online ads.",
    note: "Ready to get started? Tell us about your book and goals, and we will suggest a clear plan.",
  };

  return (
    <StudioServicePage
      service="Book Marketing"
      meta={{
        title: "Book Marketing Services USA | Promote Your Book",
        description: "Book marketing services and book promotion that put your book in front of the right readers: launch planning, targeted ads and review outreach.",
      }}
      hero={hero}
      statement={statement}
      feature={feature}
      whyImage={ThreeSteps}
      why={{
        title: "Marketing Built",
        accent: "Around Readers",
        text: "No two books share the same audience. We start by finding out who yours is for, then plan launch activity, ads and outreach around those readers and report back so you can see what is working.",
      }}
      process={workflow}
      faq={faq}
      contact={contact}
    />
  );
}
