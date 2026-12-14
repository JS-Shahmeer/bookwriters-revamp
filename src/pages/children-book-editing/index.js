import EditingPage from "@/components/editing/EditingPage";
import ShowcaseImage from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/section-one/section-one-bg.webp";
import FaqImage from "../../../public/childrenbookediting-page-assets/section-four/21.webp";
import Link from "next/link";

export default function ChildrenBookEditingPage() {
  const faqs = [
    {
      question: "What types of children’s books do you edit?",
      answer:
        "We work on picture books, early readers, chapter books, middle-grade fiction, and educational titles.",
    },
    {
      question: "How closely will the editor work with me?",
      answer:
        "Very closely. You can expect clear, ongoing communication and detailed feedback tailored to your needs.",
    },
    {
      question: "Will my voice stay intact?",
      answer:
        "Yes. Our editors focus on improving clarity and flow without changing your style.",
    },
    {
      question: "How long does editing usually take?",
      answer:
        "The timeline depends on your manuscript’s length and complexity, typically between one and three weeks.",
    },
    {
      question: "Is my manuscript safe?",
      answer:
        "Absolutely. We treat your work as confidential and respect your privacy at every stage.",
    },
  ];

  const testimonials = [
    {
      text: "I really appreciated how the editor understood my story and helped me make it better without changing my voice. It felt like a true collaboration, and the final book was much stronger because of their input.",
      name: "Sarah Jenkins",
    },
    {
      text: "Working with Nexell was a great experience. They gave clear feedback and always answered my questions quickly. I felt supported every step of the way, and my book improved in ways I did not expect.",
      name: "David Martinez",
    },
    {
      text: "The editor's attention to detail made a big difference. Nexell fixed issues I had missed and offered suggestions that made my story more engaging. I would recommend their services to other children's book writers.",
      name: "Emily Thompson",
    },
  ];

  const hero = {
    tagline: "Imaginative Stories for the Young Minds",
    heading: "",
    highlight: " Children's Book Editing Service USA ",
    subheading: " Expert Editors for Kids’ Books",
    description: "You have poured your heart into writing a children’s book. Now it’s time to fine-tune every sentence, catch overlooked mistakes, and make sure that your story connects with young minds. That’s where we come in with experience and thoughtful editors who know what makes a kids’ book truly work.",
    accent: "Editing",
    background: "/childrenbookediting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Trusted",
    highlight: " Children's Book Editor ",
    paragraphs: [
      "Our team has years of experience in working with children’s literature, from simple line edits to detailed developmental editing. We have helped books become classroom favorites, family keepsakes, and even award-winners.",
      " What sets us apart? We listen to your vision, and we never take over your voice.",
    ],
  };

  const serviceDetail = {
    tagline: "Seamless Book Edits",
    heading: "Editor for ",
    highlight: " Children's Book in the USA ",
    description: (
      <>
        {" "}
        You don’t need to be local to access high-quality editing support.
        We serve{" "}
        <Link href="/children-book-writing"> children’s book </Link>{" "}
        authors all across the USA and offer personalized assistance. You
        will communicate directly with your dedicated editor throughout
        the process to ensure your manuscript receives the attention it
        deserves.{" "}
      </>
    ),
  };

  const specialty = {
    title: "Why Writers Choose Our",
    highlight: (
      <>
        {" "}
        Children's <Link href="/book-editing"> Book Editing </Link>{" "}
        Services{" "}
      </>
    ),
    description: (
      <>
        {" "}
        Writers choose our children’s{" "}
        <Link href="/book-editing"> book editing </Link> services because
        we deeply understand the importance of age-appropriate tone and
        vocabulary. Our experienced children's book editors pay careful
        attention to pacing, dialogue, and{" "}
        <Link href="/book-illustrator"> character consistency, </Link> ensuring your story
        flows naturally and connects with young readers.
      </>
    ),
  };

  const included = {
    tagline: "Children Book Editing Services Near Me",
    heading: "Comprehensive",
    highlight: " Children’s Book Editing Service USA",
    description: "Our children’s book editing services cover everything from line edits to developmental feedback:",
    listItems: [
      "Grammar and spelling corrections",
      "Sentence structure improvements",
      "Consistency in tone and style throughout your book",
      "Age-appropriate language adjustments",
      "Suggestions to improve clarity and flow",
    ],
    bottomText: "No matter your genre or story length, our editors bring out the best in your manuscript.",
  };

  const plans = [
    {
      name: "Picture Book Edit",
      features: [
        "Read-aloud rhythm check",
        "Age-appropriate language",
        "Grammar and spelling",
      ],
    },
    {
      name: "Chapter Book Edit",
      popular: true,
      features: [
        "Everything in Picture Book Edit",
        "Story flow and pacing",
        "Character consistency",
      ],
    },
    {
      name: "Complete Edit",
      features: [
        "Everything in Chapter Book Edit",
        "Text and illustration fit",
        "Publisher-ready manuscript",
      ],
    },
  ];

  const contact = {
    title: "Ready to Take Your",
    highlightedText: "Children’s Book to the Next Level?",
    description: "You have created something special. Let our expert children’s book editor help you make it perfect for young readers everywhere. Contact us now to get started.",
  };

  return (
    <EditingPage
      meta={{
        title: "Children's Book Editing Services USA | Nexell Book Writing",
        description: "Expert children's book editors who understand age-appropriate tone, pacing & vocabulary. We refine your story so it connects with young readers. Talk to an editor today.",
      }}
      serviceName="Children’s Book Editing"
      expertLine="Every Young Reader’s Story."
      showcaseImage={ShowcaseImage}
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Fan of colourful children’s picture books" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
