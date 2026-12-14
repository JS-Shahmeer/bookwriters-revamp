import StudioServicePage from "@/components/more-services/StudioServicePage";
import FeatureImage from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/section-two/8.webp";
import StatementImage from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/section-two/section-two-left-img.webp";
import FaqImage from "../../../public/ghostwriting-page-assets/faq-section/faq-book.webp";
import Link from "next/link";

export default function BookCoverDesignPage() {
  const steps = [
    {
      number: "01",
      title: "Story & Style Talk",
      description:
        "We learn about your book’s plot, tone, and target audience before we start brainstorming the ideas.",
    },
    {
      number: "02",
      title: "Concept Sketches",
      description:
        "We create early mockups so that you can see different directions and pick the one you love.",
    },
    {
      number: "03",
      title: "Detailed Design",
      description:
        "Our designers filter out the chosen concept by adding colors, textures, and typography.",
    },
    {
      number: "04",
      title: "Final Polish",
      description:
        "We prepare high-resolution files for both print and ebook platforms.",
    },
    {
      number: "05",
      title: "Delivery & Support",
      description:
        "We hand over your files and stay available for tweaks or future projects.",
    },
  ];

  const faqItems = [
    {
      question: "What makes a good book cover design?",
      answer:
        "A good cover grabs attention and reflects the book’s mood and genre. It should be clear, eye-catching, and give readers a sense of the story inside.",
    },
    {
      question: "How long does it take to design a book cover?",
      answer:
        "Most covers take about 2–3 weeks from concept to final files. This allows time for feedback and revisions to get everything just right.",
    },
    {
      question: "Can I use photos or images I already own for my cover?",
      answer:
        "Yes, if you have the rights to those images, we can incorporate them into your cover design. Just share them with us, and we’ll build around your vision.",
    },
    {
      question: "Should I design my own book cover?",
      answer:
        "Unless you have design experience, it’s best to work with professionals who know what sells books. A well-designed cover can make a huge difference in attracting readers.",
    },
    {
      question: "How much does a professional book cover design cost?",
      answer:
        "Prices vary depending on complexity, but investing in quality design often pays off in better sales and reader interest. We offer options to fit different budgets.",
    },
    {
      question: "Will I get the rights to my book cover?",
      answer:
        "Absolutely! Once the project is finished and paid for, the cover design is yours to use however you like.",
    },
  ];

  const hero = {
    accents: ["Cover", "Best in USA"],
    eyebrow: "Creative Cover Designs",
    title: "Book Cover Design ",
    highlight: " that Draws Your Readers in - Best in USA",
    points: [
      "Covers that are made to be picked up.",
      "Eye-catching art through thoughtful typography.",
      "Fits your genre and reflects your story.",
      "Printed and digital-ready designs.",
      "Designers who listen to you first.",
      "Full guidance from sketch to final file.",
    ],
    background: "/more-services-page-assets/bookcoverdesign-page-assets/section-one/section-one-bg--.webp",
  };

  const statement = {
    image: StatementImage,
    imageAlt: "Custom book cover design shown on a stack of hardcover books",
    cta: "Design My Cover",
    badge: "Got a brilliant idea but no time to pen it down? We've got your back.",
    heading: "Custom Book Cover Design for the Book You Have Poured Your Heart into. Your Decisions - Our Creativity",
    subheading: "The first thing readers see is your cover, and we are here to make it count.",
    body: `You can have the most beautiful writing in the world, but if your cover doesn’t grab the attention, then readers may never open the first page. That is why our book cover design approach starts with understanding your story, your audience, and the sentiment you want your book to convey. We don’t pull templates from a shelf. We sketch, brainstorm, and purify until your cover feels like an extension of your words. Our book cover design services make sure your book stands out for all the right reasons, whether you are after bold and modern or soft and timeless. `,
  };

  const feature = {
    image: FeatureImage,
    imageAlt: "book cover design",
    badge: "Creativity that Stands Out",
    heading: "Professional Book Cover Design",
    highlight: " for Every Genre",
    paragraphs: [
      "Every book is different, so your cover should be too. Our custom book cover design approach means no stock artwork that has been used a hundred times before. We combine original imagery, hand-picked fonts, and colors that work in balance with your theme.",
      <>
        From romance to thrillers,{" "}
        <Link href="/memoir-writing"> memoirs to </Link>{" "}
        <Link href="/business-book-writing"> business guides, </Link> we
        have created designs that match the mood of the book and also the
        tastes of its readers. You will get a cover that looks just as
        good on a bookstore shelf as it does on an{" "}
        <Link href="/ebook-writing-services"> ebook </Link> screen because we
        handle both print and digital formats.
      </>,
      <>
        <Link href="/ebook-cover-design"> Your cover </Link> definitely will stand out and
        grab attention, whether someone is scrolling through an online
        bookstore or browsing on their tablet. After all, these days a
        book needs to look fantastic everywhere readers might find it,
        from physical shelves to tiny phone displays.
      </>,
    ],
  };

  const workflow = {
    heading: "Why Choose Nexell for Your",
    highlight: "Book Cover Design?",
    intro: "Our team analyzes what works in your genre so your cover attracts the right readers at a glance. Then we add in details that make it truly yours. That is how we deliver some of the best book cover design services in the USA.",
    steps,
  };

  const faq = {
    tag: "FAQ",
    title: "Questions that We ",
    highlight: " Hear from Authors",
    description: "If this is your first book, then definitely the process can feel overwhelming. Here is what other writers ask before they start working with us. We have already answered them, so you don’t have to make extra effort. ",
    image: FaqImage,
    items: faqItems,
  };

  const contact = {
    title: "Let’s Make Your",
    highlight: " Book Cover Unforgettable",
    description: "Your cover is more than just an image. It’s the doorway to your story. Let us create a book cover design for you that sparks curiosity and invites readers in.",
    note: "We will create a cover for your book that stands out and stays memorable long after the first glance.",
  };

  return (
    <StudioServicePage
      service="Book Cover Design"
      meta={{
        title: "Book Cover Design Services USA | Nexell Book Writing",
        description: "Readers do judge a book by its cover. Our designers create eye-catching, genre-perfect covers that stop the scroll and drive sales. Get your custom cover design today.",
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
