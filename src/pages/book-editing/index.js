import EditingPage from "@/components/editing/EditingPage";
import ShowcaseImage from "../../../public/ebookwriting-page-assets/hero-section/1.webp";
import FaqImage from "../../../public/bookediting-page-assets/section-four/17.webp";
import Link from "next/link";

export default function BookEditingPage() {
  const faqs = [
    {
      question: "What’s the difference between proofreading and editing?",
      answer:
        "Proofreading focuses on central issues like grammar and punctuation. Editing goes deeper, reworking sentence structure, improving flow, and improving clarity. We offer them both, depending on your manuscript’s needs.",
    },
    {
      question: "How long does the editing process take?",
      answer:
        "The timeline depends on your manuscript length and service type. Most projects are completed within 7–14 business days. We will give you a clear schedule before we begin.",
    },
    {
      question: "Will you change my writing style?",
      answer:
        "No. Our editors are trained to maintain your unique voice while improving readability and structure. Your message will still sound like you.",
    },
    {
      question: "Do I get to review the changes?",
      answer:
        "Absolutely. We provide tracked edits and comments throughout your manuscript. You will have full control over what stays and what goes.",
    },
    {
      question: "Are my files safe with Nexell?",
      answer:
        "Yes. We treat your work as confidential and never share or publish anything without your consent.",
    },
  ];

  const testimonials = [
    {
      text: "I thought my book was ready until I saw what Nexell’s editors did with it. Night and day difference. They brought out the best in every chapter.",
      name: "Emily R., Fiction Author",
    },
    {
      text: "The edits were thoughtful, respectful, and spot-on. I never felt like I lost control of my work.",
      name: "Dan T., Business Book Author",
    },
    {
      text: "Highly professional team. Quick turnaround, clear communication, and outstanding results.",
      name: "Aisha M., Memoir Writer",
    },
  ];

  const hero = {
    tagline: "Turn Your Draft Into a Polished Masterpiece",
    heading: "Best Book Editing",
    highlight: " Services USA ",
    subheading: "Free Consultation.",
    description: "Every great book begins with a great idea, but it’s editing that makes it unforgettable. If you have written a manuscript, our talented editors will tighten and promote it for readers and publishers.",
    accent: "Services",
    background: "/bookediting-page-assets/hero-section/hero-bg.webp",
  };

  const serviceIntro = {
    title: "Get the Best",
    highlight: " Book Editing Services Near Me ",
    paragraphs: [
      <>
        <Link href="/"> Writing a book </Link> is no small feat, but
        completing your manuscript is only the beginning. To truly engage
        your readers, your content needs to be consistent and error-free.
        That’s where professional book editing comes in.
      </>,
      <>
        We work with authors from all over the country to turn rough
        manuscripts <Link href="/book-publishing"> into publication</Link>
        -ready works. From sentence flow{" "}
        <Link href="/book-formatting"> to formatting, </Link> we make sure
        your story reads exactly the way you imagined.
      </>,
    ],
  };

  const serviceDetail = {
    tagline: (
      <>
        {" "}
        Historical <Link href="/non-fiction-writing">
          {" "}
          Nonfiction{" "}
        </Link>{" "}
      </>
    ),
    heading: "Professional Book Editing Services",
    highlight: " That Let Your Words Shine ",
    description: (
      <>
        {" "}
        The smallest mistake can pull a reader out of your story. Our
        professional book editing services go beyond the basic spots. We
        review your manuscript line by line to maintain clarity, fix
        inconsistencies, and enhance readability. We personalize our
        editing approach to suit your voice, your genre, and your goals,
        whether you are publishing fiction,{" "}
        <Link href="/non-fiction-writing"> nonfiction, </Link> or academic
        work.
      </>
    ),
  };

  const specialty = {
    title: "Specialized",
    highlight: " Book Editing and Formatting Services for Every Genre",
    description: "We are here to provide book editing services USA that align with your subject and audience, whether you're working on a historical novel, a business guide, or a memoir. Our editors don’t just find errors. They understand the context, pacing, and what readers expect in each category. We edit for meaning, not just grammar, so your message lands exactly the way it should.",
  };

  const included = {
    tagline: "Professional Book Editors",
    heading: "What’s Included in Our",
    highlight: " Book Editing Services",
    description: "Working with Nexell means teaming up with editors who value your vision. Every change we suggest has a reason, and every edit is made with your approval.",
    listItems: [
      "Spelling, grammar, and punctuation checks.",
      "Sentence restructuring for transparency and flow.",
      "Maintain style and tone throughout your manuscript.",
      "Line-by-line feedback and margin suggestions.",
      "Formatting adjustments for publisher guidelines.",
      "Personalized attention based on your book's needs.",
    ],
    bottomText: (
      <>
        {" "}
        You don’t need to search endlessly <Link href="/proofreading"> for proofreading </Link> services near
        me. Our nationwide team of experts is ready to work with you
        remotely to ensure the best quality.{" "}
      </>
    ),
  };

  const plans = [
    {
      name: "Proofreading Pass",
      features: [
        "Spelling, grammar and punctuation",
        "Consistency checks",
        "Clean, publish-ready copy",
      ],
    },
    {
      name: "Line Editing",
      popular: true,
      features: [
        "Everything in Proofreading",
        "Sentence flow and clarity",
        "Line-by-line feedback",
      ],
    },
    {
      name: "Full Editing",
      features: [
        "Everything in Line Editing",
        "Structure and pacing review",
        "Formatting for publishers",
      ],
    },
  ];

  const contact = {
    title: "Ready to",
    highlightedText: "Get Your Book Edited?",
    description: "You’ve written the words. Now let’s make them count. Get in touch with us today, and we will help you bring out the full potential of your manuscript. Your story deserves to be read and remembered.",
  };

  return (
    <EditingPage
      meta={{
        title: "Professional Book Editing Services USA | Nexell Writing",
        description: "From developmental edits to line-by-line polish — our editors strengthen your manuscript without losing your voice. Affordable rates. Fast turnaround. Get a free sample edit.",
      }}
      serviceName="Book Editing"
      expertLine="Every Kind of Manuscript."
      showcaseImage={ShowcaseImage}
      hero={hero}
      serviceIntro={serviceIntro}
      serviceDetail={serviceDetail}
      specialty={specialty}
      included={included}
      plans={plans}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Edited memoir shown as a finished hardcover book" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
