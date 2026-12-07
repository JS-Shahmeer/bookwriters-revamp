import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/memoir-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import FaqImage from "../../../public/bookwriting-pages-assets/memoir-writing-assets/hero-section/hero-right.webp";

export default function MemoirWritingPage() {
  const intro = {
    title: "Professional Memoir Ghostwriter Who Just Gets It",
    subtitle: "Hire a memoir writer who brings your vision to the pages.",
    description:
      "If you’re searching for a memoir ghostwriter who listens, understands your story, and respects your voice, then you’re in the right place. We don’t just take notes and start writing. We will collaborate, suggest, revise, and check in so that you always feel heard. We meet you where you are, whether you’ve written 50 pages or haven’t written a single word. We’re with you the whole way from outline to final draft.",
    image: ImgRight,
    alt: "memoir ghostwriting",
  };

  const hiringProcess = {
    leftTagline: "What We Help With - Memoir writer for hire",
    leftTitle: "Nexell memoir ghostwriting services",
    leftDescription:
      "This isn’t about creating drama or adding filler. It’s about writing your story down in a way that feels perfect.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Turning Your Life</span>
        <br className="md:block hidden" /> Story into a Compelling Memoir
      </>
    ),
    rightPara: (
      <>
        <span>
          We transform your memories and experiences into a personal, authentic,
          and polished manuscript ready for publication.
        </span>
      </>
    ),
    steps: [
      "Taking raw memories and shaping them into a full book",
      "Capturing your tone, voice, and emotion",
      "Avoiding overdone phrases or exaggerated stories",
      "Making sure it’s personal, not preachy",
      "Delivering a clean, complete manuscript for agents or self-publishing",
    ],
  };

  const highlights = {
    tagline: "Why Choose Us ",
    title: (
      <>
        Why People Choose Our
        <span className="text-sage"> Memoir Writing Services </span> - We are
        Here to Sprinkle Life in Your Story.
      </>
    ),
    description:
      "We’re not here to make your story truly inviting. Most of our clients aren’t writers. They’re parents, caregivers, business owners, survivors, quiet achievers. What do they all have in common? A story they want to share, and you’re one of them. Our team of memoir writers has worked with people from all walks of life. We don’t have a standard process. Every memoir is unique, and we treat it with personalization.",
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
        How Our{" "}
        <span className="text-sage"> Memoir Ghostwriting Services </span> Work
      </>
    ),
    description:
      "Writing your life story isn’t about fancy language. It’s about truth. And we build the writing process around that. Simple, honest, and made for you.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "We Listen First ",
        description:
          "You talk and we listen. That’s how we start the project, not directly from outlines or pressure.",
      },
      {
        icon: Icon2,
        title: "We Build the Structure Together",
        description:
          "We help shape your story in a way that makes sense to readers, with you involved at every step.",
      },
      {
        icon: Icon3,
        title: "We Write in Your Voice",
        description:
          "Everything is written in your tone and your rhythm. This isn’t our book. It’s all yours.",
      },
      {
        icon: Icon4,
        title: "Polished Final Draft",
        description:
          "We edit and refine until your story reads like the best version of itself. Clean, clear, and ready for the world to read.",
      },
    ],
  };

  const faqs = [
    {
      question: "Do I need to be a good writer to start?",
      answer: "No. You just need the story. We’ll help shape it, step by step.",
    },
    {
      question: "How involved will I be in the process?",
      answer:
        "As much or as little as you want. Some clients send voice notes. Others want weekly calls. We adapt to what works for you.",
    },
    {
      question: "What’s the difference between a memoir and an autobiography?",
      answer:
        "Autobiographies often cover your whole life. A memoir usually focuses on a specific theme or chapter. We can help you decide which makes more sense for your story.",
    },
    {
      question: "Can I review and change what you write?",
      answer:
        "Always. You get full control. Nothing is final until you say it is.",
    },
    {
      question: "How long does it take to complete a memoir?",
      answer:
        "It depends on how much material you have and how involved you want to be. Most memoirs take around 4 to 6 months.",
    },
    {
      question: "Can you help if I’ve already started writing?",
      answer:
        "Absolutely. We can work from your drafts, notes, or even just voice recordings.",
    },
    {
      question: "Will the book sound like me or like someone else wrote it?",
      answer:
        "It will sound like you. We study your voice carefully and make sure it comes through on every page.",
    },
    {
      question: "What happens after the writing is done?",
      answer:
        "You get a clean, edited manuscript ready for publishing. We also have in-house trusted editors, designers, and publishers if needed.",
    },
    {
      question: "Is everything we share confidential?",
      answer:
        "Yes. 100%. What you tell us stays with us. Your story, your rights, your privacy.",
    },
  ];

  const testimonials = [
    {
      text: "I never thought I would write a book, but the way they listened and pulled my story together made it feel natural. I cried when I read the first draft. It just sounded like me.",
      name: "Mariam A.",
    },
    {
      text: "My mom always wanted her life story told. I didn’t know where to start. Nexell made it feel simple and respectful. We now have a book we’re proud to share with family.",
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
    title: "Memoir Ghostwriting that Tells Your Story Honestly with Real",
    highlightedText: "Emotions and Words That Sound Exactly Like You",
    description: "You may not want to be a writer, but you might have a story that’s worth telling others. And we’re here to help you present it that way, whether it’s a journey through loss, triumph, change, or survival. Our creative memoir ghostwriting team will capture your voice, your moments, and your message effortlessly without any pressure or confusing steps.",
    bookCover: { title: "Memoir", accent: "Writing" },
  };

  const contact = {
    title: "Let’s Put",
    highlightedText: "Your Story Into Words",
    description: "Tell us what happened. We’ll help you with memoir ghostwriting and turn it into something real with honesty, heart, and the kind of care that stories like yours deserve.",
  };

  return (
    <BookWritingPage
      meta={{
        title: "Memoir Writing Services USA | Nexell Book Writing",
        description: "Capture the moments that shaped you. Our memoir writers turn your personal experiences into emotionally powerful stories that move readers. Get a free consultation now.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Fan of memoirs" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
