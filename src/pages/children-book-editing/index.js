import EditingPage from "@/components/editing/EditingPage";
import Link from "next/link";
import ThreeSteps from "../../../public/childrenbookediting-page-assets/illustrations/children-editing-three-steps.webp";
import EditingDesk from "../../../public/childrenbookediting-page-assets/illustrations/children-editing-desk.webp";
import FormBooks from "../../../public/childrenbookediting-page-assets/illustrations/children-editing-form-books.webp";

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
        "Yes. We treat your work as confidential and respect your privacy at every stage.",
    },
  ];

  const testimonials = [
    {
      text: "I really appreciated how the editor understood my story and helped me make it better without changing my voice. It felt like a true collaboration, and the final book was much stronger because of their input.",
      name: "Sarah Jenkins",
    },
    {
      text: "Working with Inkspire was a great experience. They gave clear feedback and always answered my questions quickly. I felt supported every step of the way, and my book improved in ways I did not expect.",
      name: "David Martinez",
    },
    {
      text: "The editor's attention to detail made a big difference. Inkspire fixed issues I had missed and offered suggestions that made my story more engaging. I would recommend their services to other children's book writers.",
      name: "Emily Thompson",
    },
  ];

  const hero = {
    tagline: "Imaginative Stories for Young Minds",
    heading: "",
    highlight: " Children's Book Editing Services USA ",
    subheading: " Expert Editors for Kids’ Books",
    description: "You have put your heart into writing a children’s book. Now it is time to refine each sentence, catch overlooked mistakes and make sure your story connects with young readers. Our editors know what helps a kids’ book work.",
    accent: "Editing",
    background: "/childrenbookediting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Trusted",
    highlight: " Children's Book Editor ",
    paragraphs: [
      "Our editors work on children’s literature, from picture book editing to early readers and middle grade, and from simple line edits to detailed developmental editing. We help your story read well aloud, suit its age group and hold a child’s attention.",
      " What sets us apart? We listen to your vision, and we never take over your voice.",
    ],
  };

  const serviceDetail = {
    tagline: "Careful Book Edits",
    heading: "Editor for ",
    highlight: " Children's Book in the USA ",
    description: (
      <>
        {" "}
        You don’t need to be local to get quality editing. We help{" "}
        <Link href="/children-book-writing"> children’s book </Link>{" "}
        authors across the USA with personal support. You communicate directly with your editor, so your manuscript gets the attention it deserves.{" "}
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
        <Link href="/book-editing"> book editing </Link> services because we understand how much age-appropriate tone and vocabulary matter. Our children’s book editors pay close attention to pacing, dialogue and{" "}
        <Link href="/book-illustrator"> character consistency, </Link> so your story flows naturally and connects with young readers.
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
    bottomText: "Whatever your genre or story length, our editors help your manuscript read at its best.",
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
    description: "You have created something special. Let our children’s book editors help you get it ready for young readers. Contact us to get started.",
    image: FormBooks,
  };

  return (
    <EditingPage
      meta={{
        title: "Children’s Book Editing Services in the USA | Inkspire",
        description: "Children’s book editing services from editors who know age-appropriate tone, pacing and vocabulary. We refine picture books and early readers. Free quote.",
      }}
      serviceName="Children’s Book Editing"
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
      serviceImages={[ThreeSteps, EditingDesk]}
    />
  );
}
