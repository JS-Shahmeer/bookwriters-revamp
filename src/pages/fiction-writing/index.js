import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/fiction-writing-assets/hero-section/hero-right.webp";

export default function FictionWritingPage() {
  const intro = {
    title: "Fiction That Captivates and Keeps Your Readers Hooked",
    subtitle: "Fiction Writing Services USA - Not Real, But Unreal!",
    description: (
      <>
        If you’ve been searching for a fiction writer near me, cheers, because
        you’ve found your home. Our fiction ghostwriters are pros at turning
        your vision into fully developed novels that will touch your readers’
        minds and hearts. We will customize every detail to your vision, be it
        building immersive fictional worlds or refining character arcs and
        shaping influential plotlines. As a leading fiction{" "}
        <Link href="/">book writing</Link> company, we invite you to
        explore our skills and let us make you an industry-leading author.
      </>
    ),

    image: ImgRight,
  };

  const hiringProcess = {
    leftTagline: "Get Your Incredible Story Published By",
    leftTitle: "Hire Fiction Ghostwriter with Nexell",
    leftDescription:
      "Your idea means something, and we get it. That’s why authors in the USA choose us for their fiction ghostwriting. We are chosen because:",
    leftDescription2:
      "When you hire a ghostwriter from us, you won’t just get pages. You will gain a trusted partner in your creative journey.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Crafting Fiction That</span>
        <br className="md:block hidden" /> Feels Personal, Real, and True to You
      </>
    ),
    rightPara: (
      <>
        <span>We shape your ideas into vivid fiction that reflects your tone, pace, and emotional depth.</span>
      </>
    ),
    steps: [
      "We customize our storytelling to showcase your tone, pace, and emotion.",
      "We keep the process clear and personal, and eliminate the confusion.",
      "We treat your idea with respect as it’s our own mission too.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Nexell Book Writing ",
    title: (
      <>
        We provide
        <span className="text-sage"> fiction writing services USA </span> that
        are delivered on time and guided by a process that keeps you in control.
      </>
    ),
    description:
      "Take the first step today toward completing your book by contacting us. Tell us where you are in your thought process, and we will sprinkle our magic through professional fiction book writing. It’s truly your time to shine as a bestselling author.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "Stories evolve, and your version should too. If you change your mind about a character or plotline, we are happy to make the necessary adjustments. We offer unlimited edits so your manuscript feels just right to you.",
      },
      {
        title: "Fiction-Ready Designers",
        description:
          "A great book deserves a cover that grabs attention. Our design team focuses on layout, typography, and visuals that fit your story perfectly. So the right readers stop, look, and read.",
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
        What Happens When <span className="text-sage"> We Write Together</span>
      </>
    ),
    description:
      "We don’t just write books. We deliver your message, voice, and brand to the right people. Here is how our fiction book writing services make your journey rewarding.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Always On Time",
        description:
          "We follow a structured process that keeps your book moving without delays. You will always know what’s next and when to expect it.",
      },
      {
        icon: Icon2,
        title: "Unlimited Revisions",
        description:
          "If you want to adjust a scene, a chapter, or even a major plotline, we will happily revise until it feels right.",
      },
      {
        icon: Icon3,
        title: "Cover Design That Works",
        description:
          "People do judge a book by its cover. Our designers create layouts and visuals that make readers stop, look, and want to read more.",
      },
      {
        icon: Icon4,
        title: "Writers with Real Experience",
        description:
          "Our in-house team includes award-winning authors, editors, and specialists across genres. You’ll work with someone who truly understands fiction.",
      },
    ],
  };

  const faqs = [
    {
      question: "Can I hire someone to write my fiction book for me?",
      answer:
        "Yes, you can. Many authors choose to work with ghostwriters when they have a great idea but need help turning it into a full story. It’s a common and trusted process.",
    },
    {
      question: "Will the ghostwriter write the entire book?",
      answer:
        "If you want them to. Some writers come to us with a few pages or just a rough idea, while others have a full outline. We can take over wherever you are in the process.",
    },
    {
      question: "Who owns the rights to the finished book?",
      answer:
        "You do. Once the final draft is approved, the copyright belongs entirely to you. Your name goes on the book.",
    },
    {
      question: "Can I stay involved in the writing process?",
      answer:
        "Of course. We’ll check in regularly to make sure the story reflects your vision and voice. You’ll be part of every major decision along the way.",
    },
    {
      question: "What types of fiction do you write?",
      answer:
        "We cover a wide range from mystery, romance, and fantasy to drama, historical fiction, and science fiction. If you have a genre in mind, we’ll match you with a writer who knows it well.",
    },
    {
      question: "Will you help shape the characters and plot?",
      answer:
        "Yes. Strong storytelling needs strong characters. We’ll help refine personalities, motivations, and plot turns to keep your story engaging.",
    },
    {
      question: "What if I’ve already written part of my book?",
      answer:
        "That’s totally fine. We can continue where you left off, improve what you’ve written, or help restructure it into a stronger draft.",
    },
    {
      question: "Do you help with publishing after the book is finished?",
      answer:
        "Yes, we do. We offer support with formatting, editing, and getting your book ready for print or digital release. We can also help with next steps like self-publishing or pitching to agents.",
    },
    {
      question: "Will everything I share stay private?",
      answer:
        "Absolutely. Your story, notes, and personal information will remain 100% confidential. We sign NDAs and take your privacy seriously.",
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
    title: "Open the Door to Your Imagination with Our Fiction Book",
    highlightedText: "Writing Services in the USA",
    description: (
      <>
        Imagine that your story is unfolding like a secret whispered on
        pages. Fiction writing is not just about telling a tale. It’s
        about inviting the readers into the world that only you can
        visualize. When you hire us, you tap into creative collaboration
        with our talented fiction{" "}
        <Link href="/ghost-writing-services">ghostwriter</Link> who breathes life
        into your characters, themes, and plot. We are not here to impress
        you with sweet talk. See for yourself what our team is capable of.
      </>
    ),
    bookCover: { title: "Fiction", accent: "Writing" },
  };

  const contact = {
    title: "Get Started on",
    highlightedText: "Your Fiction Book Writing",
    description: "Got questions or ideas you want to talk about? We are here to make publishing and promoting your book a piece of cake. Just reach out because we love talking books!",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Fiction Book Writing Services USA | Nexell Book Writing",
        description: "Bring your fictional world to life with our expert writers. Compelling plots, vivid characters & page-turning storytelling. Hire a fiction ghostwriter today free consultation.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Fan of fiction novels" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
