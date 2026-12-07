import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/biography-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/biography-writing-assets/hero-section/hero-right.webp";

export default function BiographyWritingPage() {
  const intro = {
    title: "Bring Your Story to Life with Nexell's Biography Writing Services",
    subtitle: "Biography Writers for Hire Who Turn Moments into Masterpieces",
    description:
      "If you’ve been searching for bio writers for hire who listen to your story, then you’ve found the right place. Our team writes every chapter to reflect the person behind the words, whether you're writing your own biography or telling the life of someone who inspired you. We do the heavy lifting with heart, from interviews and fact-checking to elegant storytelling and final drafts. Let us turn your life story into a book that inspires, teaches, or simply stands as a memory preserved in time.",
    image: ImgRight,
    alt: "Biography writer",
  };

  const hiringProcess = {
    leftTagline: "Hire a Biography Writer You Can Trust",
    leftTitle: "Nexell Biography Writing",
    leftDescription: (
      <>
        Working with <Link href="/ghost-writing-services"> a ghostwriter </Link> should
        feel like talking to someone who gets it. Here's why people choose
        Nexell to hire a biography writer.
      </>
    ),
    leftDescription2:
      "Your story deserves more than just ink on paper. It deserves a writer who sees you.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Telling Your Life </span>
        <br className="md:block hidden" /> Story with Authenticity
      </>
    ),
    rightPara: (
      <>
        <span>We listen, understand, and transform your experiences into a polished, authentic story that reflects your voice and emotions.</span>
      </>
    ),
    steps: [
      "We listen before we write. Your truth matters more than fancy words.",
      "Our process is clear, respectful, and always centered on your comfort level.",
      "We capture not just events, but your tone, rhythm, and emotions.",
      "We deliver the story that you want told, with empathy, professionalism, and care.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Us",
    title: (
      <>
        The Real Deal in
        <span className="text-sage"> Biography Writing Services </span> Step
        into the World of Endless Possibilities with Us.
      </>
    ),
    description: (
      <>
        We understand the trust it takes to hand over your story to some
        strangers. <Link href="/"> At Nexell, </Link> our goal is to make the
        process feel right from the very first conversation. Our professional
        biography writing services are flexible and crafted around storytelling
        that sounds exactly like you.
      </>
    ),
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Change your mind about a memory? Decide if your chapter needs more detail. No problem. We are here until it feels perfect to you.",
      },
      {
        title: "Design That Matches the Story",
        description: (
          <>
            A well-designed <Link href="/ebook-cover-design"> book cover </Link>{" "}
            is not just a nice touch. It’s part of the legacy. Our team crafts
            visuals that reflect your story’s tone and era.
          </>
        ),
      },
      {
        title: "Writers Who Understand Legacy",
        description: (
          <>
            <Link href="/"> Our writers </Link> aren’t just talented. They know
            what it means to write someone’s life. Many are published
            memoirists, journalists, and biographers with deep sensitivity to
            personal stories.
          </>
        ),
      },
    ],
  };

  const features = {
    title: (
      <>
        What You Get When <span className="text-sage"> You Work With Us </span>
      </>
    ),
    description:
      "Your story, your voice, our help. That’s how we do it. We’ve got your back. Here’s what working with our biography writer includes:",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Timely Completion",
        description:
          "We don’t let your story drag through drafts. Our process is structured and collaborative from start to finish.",
      },
      {
        icon: Icon2,
        title: "Revisions That Respect Your Voice",
        description:
          "From tone tweaks to chapter edits, we revise with care and always consult with you.",
      },
      {
        icon: Icon3,
        title: "Cover Design That Represents You",
        description:
          "Your biography deserves a look that fits its content, modern, classic, or somewhere in between.",
      },
      {
        icon: Icon4,
        title: "Real Writers, Real Experience",
        description: (
          <>
            Our team brings years of <Link href="/non-fiction-writing"> nonfiction </Link> writing
            experience, especially in crafting biographies that feel intimate
            and real.
          </>
        ),
      },
    ],
  };

  const faqs = [
    {
      question: "What does a biography writer do?",
      answer:
        "A biography writer will help in turning your life story into a compelling narrative. This includes interviews, research, and writing in your voice while maintaining emotional accuracy.",
    },
    {
      question: "Can I be involved in the writing process?",
      answer:
        "Yes! We encourage regular check-ins and welcome your feedback throughout the project. Your involvement ensures that the story stays authentic.",
    },
    {
      question: "How long does it take to complete a biography?",
      answer:
        "It completely depends on the length and complexity, but typically ranges from 3 to 6 months. We will provide a timeline before we start working.",
    },
    {
      question: "Do I need to have a draft or outline before I begin?",
      answer:
        "Not at all. Whether you have just an idea or detailed notes, we can start from wherever you are and guide the process.",
    },
    {
      question: "What if I want to include interviews or family input?",
      answer:
        "We can incorporate insights from family, friends, or colleagues into your biography. We will help gather and weave them into the story flawlessly.",
    },
    {
      question: "Can you help me publish my biography once it’s finished?",
      answer:
        "Absolutely. We assist with formatting, editing, and offer publishing support, whether you are going the traditional or self-publishing route.",
    },
    {
      question: "Is everything I share with you confidential?",
      answer:
        "Yes. All of your personal details, interviews, and drafts remain 100% confidential. We are happy to sign an NDA for your peace of mind.",
    },
    {
      question:
        "Do you write biographies for public figures or private individuals?",
      answer:
        "Both! Whether you’re a public figure, an entrepreneur, or someone wanting to preserve a family story, we handle it with equal dedication.",
    },
    {
      question: "How do I get started?",
      answer:
        "Reach out with your idea or questions. We will set up a call to learn about your story and walk you through our approach.",
    },
  ];

  const testimonials = [
    {
      text: "I had years of journals and memories, but Nexell made them into something my kids and grandkids could hold. I am beyond grateful and happy that I chose them.",
      name: "Alyssa H.",
    },
    {
      text: "I wanted to tell my late father’s story. Nexell handled it with so much care and the book brought peace to our whole family.",
      name: "T. Morgan",
    },
    {
      text: "Didn’t expect to feel so heard. The process felt safe and respectful from start to finish. Thanks Nexell! Well done.",
      name: "James R.",
    },
    {
      text: "This was personal. I wasn’t sure anyone could tell my story without changing, but they kept every bit of it true. So thankful.",
      name: "Sana I.",
    },
  ];

  const hero = {
    title: "Capture the Journey of a Lifetime with a",
    highlightedText: "Biography Writer From Our Best in the Book Writing Business Company",
    description: "A great biography is not just a list of events. It’s a legacy on paper because every step, stumble, triumph, and turning point is woven into a narrative that’s worth remembering. When you work with our biography writer, you are not just sharing your story. You are preserving it for generations to come. Our writers don’t invent the drama or exaggerate things. They highlight what’s real and make it unforgettable for you and your audience.",
    bookCover: { title: "Biography", accent: "Writing" },
  };

  const contact = {
    title: "Let’s Begin",
    highlightedText: "Your Biography Today",
    description: "There’s no perfect time to start writing your story. Just the right moment to say yes to it. Let us help you tell it with care, creativity, and craftsmanship.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Top Biography Writer in USA | Nexell Book Writing Services",
        description: "If you’re looking for a biography writer, your wait is over, as we are the premier book writing company in the USA, offering professional biography writing services.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Fan of biographies" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
