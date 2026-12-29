import BookWritingPage from "@/components/book-writing/BookWritingPage";
import HeroBooks from "../../../public/bookwriting-pages-assets/book-illustrator-assets/illustrator-hero-books.webp";
import ThreeSteps from "../../../public/bookwriting-pages-assets/book-illustrator-assets/illustrator-three-steps.webp";
import FormBooks from "../../../public/bookwriting-pages-assets/book-illustrator-assets/illustrator-form-books.webp";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";

export default function BookIllustratorPage() {
  const intro = {
    title: "Book Illustrations That Fit Your Story",
    subtitle: "Custom Book Illustration Services for Every Genre",
    description:
      "Looking for a book illustrator to bring your pages to life? We handle it all, from colorful drawings for kids to clean, clever artwork for adult books. We match the style and mood to what your readers expect, so your pictures help tell the story.",
    image: ThreeSteps,
    wideImage: true,
    alt: "Book illustrator",
  };

  const hiringProcess = {
    leftTagline: "A Book Illustration Company That Gets You",
    leftTitle: "Inkspire Book Illustration",
    leftDescription: (
      <>
        When you hire a book illustrator <Link href="/"> from Inkspire, </Link>{" "}
        you get more than pictures. You get a partner who listens and works with you.
      </>
    ),
    leftDescription2:
      "You get an artist who cares about your story as much as you do.",
    rightTagline: "Illustration Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Bringing Your Book</span>
        <br className="md:block hidden" /> to Life Through Illustration
      </>
    ),
    rightPara:
    (
      <>
        <span>We turn your ideas into vivid, engaging illustrations and keep you involved until the artwork is right.</span>
      </>) ,
    steps: [
      "We turn your descriptions and ideas into clear, expressive images.",
      "We share regular updates so you are involved at every step.",
      "We make changes until you are happy with the results.",
    ],
  };

  const highlights = {
    tagline: "Why Hire Our Book Illustrators",
    title: (
      <>
        Tell Your Story in Pictures, and See for Yourself What Our
        <span className="text-sage"> Book Illustration </span> Team Can Do.
      </>
    ),
    description:
      "We don’t just draw. We tell your story with pictures. Our illustrators make sure your book’s art matches its tone and feels right. We work efficiently without rushing quality, keep you in control and agree on delivery dates up front.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "We want you to love your art, so we refine and adjust until it feels right.",
      },
      {
        title: "Artists Who Know Their Stuff",
        description: (
          <>
            Our book illustrators work in a range of styles. We match you with an artist who suits your project, whether it is playful{" "}
            <Link href="/children-book-writing"> kids’ books </Link>
            or <Link href="/fiction-writing"> serious fiction. </Link>
          </>
        ),
      },
      {
        title: "Print-Ready Files",
        description:
          "We deliver files prepared for print and digital, so you can publish with confidence.",
      },
    ],
  };

  const features = {
    title: (
      <>
        How We Work <span className="text-sage"> With You </span>
      </>
    ),
    description:
      "We create a look and feel that fits the content of your book. Here is what to expect when you work with us.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Clear Deadlines",
        description:
          "From the start, we give you a clear plan of what happens, when it happens and how long it takes. You always know the next step.",
      },
      {
        icon: Icon2,
        title: "Your Feedback Matters",
        description:
          "We check in regularly, listen to your feedback and keep adjusting until the illustrations feel right. Nothing moves forward without your approval.",
      },
      {
        icon: Icon3,
        title: "Covers That Draw Readers In",
        description:
          "We design covers that match your story’s tone and catch the eye on a shelf or a screen.",
      },
      {
        icon: Icon4,
        title: "Skilled Artists",
        description:
          "Our illustrators understand storytelling. From playful children’s books to graphic novels, we match you with an artist who can turn your words into visuals that connect.",
      },
    ],
  };

  const faqs = [
    {
      question: "How do I start working with a book illustrator?",
      answer:
        "Tell us about your book and share any visual ideas you have, even a feeling or theme. We will guide you through each step.",
    },
    {
      question: "Do I need to have all the details planned out?",
      answer:
        "Not at all. You don’t need a full vision or storyboard. We ask questions, help shape the style and walk you through it.",
    },
    {
      question: "Can you illustrate children’s books?",
      answer:
        "Yes, and we love it. We create bright, age-appropriate art that keeps children engaged and brings the story to life.",
    },
    {
      question: "Who owns the rights to the illustrations?",
      answer:
        "Once the final payment is made, the artwork is yours to use in your book, on your website and in promotions.",
    },
    {
      question: "Can I ask for changes after I see the first sketches?",
      answer:
        "Absolutely. If something feels off at any stage, tell us, and we will revise until you are happy.",
    },
    {
      question: "How long does it take to finish a book’s illustrations?",
      answer:
        "It depends on the number of illustrations and the style. A full book often takes 3 to 6 weeks, and we share a timeline before we begin.",
    },
    {
      question: "What file types will I get?",
      answer:
        "Usually high-resolution JPGs, layered PSD files and print-ready PDFs. If you need another format, just ask.",
    },
    {
      question: "Do you offer packages for multiple illustrations?",
      answer:
        "Yes. Whether you need a few pieces or full-page spreads for every chapter, we offer flexible packages for different book types and budgets.",
    },
    {
      question: "Will the illustrations match my story’s mood?",
      answer:
        "Yes. We learn about your story’s tone and audience first, then choose colors, expressions and details to match.",
    },
  ];

  const testimonials = [
    {
      text: "Inkspire’s illustrator brought my graphic novel to life. The characters look exactly how I imagined. Great work.",
      name: "Jonas R.",
    },
    {
      text: "I’m new to children’s books, but Inkspire made the illustration process easy and fun. I highly recommend them.",
      name: "Eliza D.",
    },
    {
      text: "I felt heard and understood the whole time. The artwork exceeded my expectations. All thanks to the creative team.",
      name: "Cam H.",
    },
    {
      text: "They paired me with an illustrator who really got my story’s feel. Readers love the pictures.",
      name: "Priya S.",
    },
  ];

  const hero = {
    image: HeroBooks,
    title: "Do Something Special with Inkspire’s",
    highlightedText: "Book Illustration Services in the USA",
    description: "A good story deserves great pictures. The right artwork makes it stand out, whether you write children’s books or graphic novels. When you hire a book illustrator at Inkspire, you work closely with an artist on images that fit your words, never generic art. Your ideas guide us, and our artists bring them to life.",
    bookCover: { title: "Book", accent: "Illustration" },
  };

  const contact = {
    image: FormBooks,
    title: "Let’s Talk About",
    highlightedText: "Your Book Illustration",
    description: "Whether you need a single cover or a fully illustrated book, our team is here to help. Reach out today and tell us about your story.",
  };

  return (
    <BookWritingPage
      service="Book Illustrator"
      meta={{
        title: "Book Illustration Services USA | Hire a Book Illustrator",
        description: "Hire a book illustrator for children’s books, graphic novels and covers. Our book illustration services deliver custom artwork in print-ready files.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
