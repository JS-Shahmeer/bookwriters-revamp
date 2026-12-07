import BookWritingPage from "@/components/book-writing/BookWritingPage";
import ImgRight from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-one/section-one-right.png";
import Icon1 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico1.png";
import Icon2 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico2.png";
import Icon3 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico3.png";
import Icon4 from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/oew-ico4.png";
import MiddleImg from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-four/men-ico.webp";
import Link from "next/link";
import FaqImage from "../../../public/bookwriting-pages-assets/book-illustrator-assets/hero-section/hero-right.webp";

export default function BookIllustratorPage() {
  const intro = {
    title: "Illustration Books That Fit Your Story",
    subtitle: "Custom Book Illustration Services for Every Genre",
    description:
      "Looking for a book illustrator or someone who creates visuals for your book? We handle it all. From colorful drawings for kids to smart and neat artwork for adult books, we make sure that your book looks great. We know how to match the style and mood to what your readers expect. Your book will stand out with pictures that tell their own story.",
    image: ImgRight,
    alt: "book illustrator",
  };

  const hiringProcess = {
    leftTagline: "Book Illustration Company Who Gets You",
    leftTitle: "Nexell illustration books",
    leftDescription: (
      <>
        When you hire a book illustrator <Link href="/"> from Nexell, </Link>{" "}
        you will get more than just pictures. You will get a partner who listens
        and works with you.
      </>
    ),
    leftDescription2:
      "You won’t just get art, you get someone who cares about your story as much as you do.",
    rightTagline: "GhostWriting Process",
    rightTitle: (
      <>
        <span className="text-mustard leading-normal">Bringing Your Book</span>
        <br className="md:block hidden" /> to Life Through Illustration
      </>
    ),
    rightPara:
    (
      <>
        <span>We transform your ideas into vivid, engaging illustrations, keeping you involved every step of the way until the artwork is perfect.</span>
      </>) ,
    steps: [
      "We turn your descriptions and ideas into clear, simple images.",
      "We keep you involved every step of the way with regular updates.",
      "We make changes as you ask until you’re happy with the results.",
    ],
  };

  const highlights = {
    tagline: "Why Choose Nexell Book Writing",
    title: (
      <>
        We are Proud to Be the Best in the USA, and We Want You to See for
        Yourself What Our
        <span className="text-sage"> Book Illustration </span> Team is Capable
        of.
      </>
    ),
    description:
      "We don’t just draw. We tell your story with pictures. Our team has years of experience in illustration services. We make sure that your book’s art matches the tone and feels right. We work fast but never rush the quality. You stay in control, and we deliver it on time.",
    features: [
      {
        title: "Unlimited Revisions",
        description:
          "We want you to love your art. So we fix and tweak as many times as needed until it feels just right.",
      },
      {
        title: "Artists Who Know Their Stuff",
        description: (
          <>
            Our book illustrators specialize in different types of books. We
            match you with the perfect artist, whether it’s playful{" "}
            <Link href="/children-book-writing"> kid's books </Link>
            or <Link href="/fiction-writing"> serious fiction. </Link>
          </>
        ),
      },
      {
        title: "Print-Ready Files",
        description:
          "We give you files that work for print and digital, so you can publish without worries.",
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
      "We don’t just create images. We create the look and feel that aligns with the content of your book. Here’s what to expect when working with us.",
    middleImage: MiddleImg,
    features: [
      {
        icon: Icon1,
        title: "Clear Deadlines",
        description:
          "We keep things simple. Right from the start, we give you a clear plan of what's happening, when it’s happening, and how long it’ll take. You'll always know what stage we’re at and what comes next.",
      },
      {
        icon: Icon2,
        title: "Your Feedback Matters",
        description:
          "We check in with you regularly, listen carefully to your feedback, and keep making changes until the illustrations feel just right. Nothing moves forward without your say.",
      },
      {
        icon: Icon3,
        title: "Covers That Draw Readers In",
        description:
          "We design covers that match your story’s tone and instantly catch attention, whether it’s on a bookstore shelf or a screen.",
      },
      {
        icon: Icon4,
        title: "Skilled Artists",
        description:
          "Our illustrators understand storytelling. From playful children’s book illustrators to seasoned professionals, we match you with the right artist who knows how to turn your words into visuals that connect with your audience.",
      },
    ],
  };

  const faqs = [
    {
      question: "How do I start working with a book illustrator?",
      answer:
        "Just reach out and tell us about your book. Share any ideas you already have for the visuals—even if it’s just a feeling or a theme. From there, we guide you through each step and make it easy to get started.",
    },
    {
      question: "Do I need to have all the details planned out?",
      answer:
        "Not at all. You don’t need a full vision or storyboard. Even if you’re unsure, we’ll ask the right questions, help shape the visual style, and walk you through everything.",
    },
    {
      question: "Can you illustrate children’s books?",
      answer:
        "Yes, we love working on children’s books. Our illustrators know how to create bright, fun, and age-appropriate art that keeps kids engaged and brings the story to life.",
    },
    {
      question: "Who owns the rights to the illustrations?",
      answer:
        "Once the final payment is made, the artwork belongs to you completely. You’re free to use it in your book, on your website, in promotions—wherever you want.",
    },
    {
      question: "Can I ask for changes after I see the first sketches?",
      answer:
        "Absolutely. Your input matters at every stage. If something feels off or needs adjusting, just let us know. We’ll revise it until you’re happy with how it looks.",
    },
    {
      question: "How long does it take to finish a book’s illustrations?",
      answer:
        "That depends on the number of illustrations and the complexity of the style you want. On average, a full book takes about 3 to 6 weeks, but we’ll give you a clear timeline before we begin.",
    },
    {
      question: "What file types will I get?",
      answer:
        "We’ll send you everything you need—usually high-resolution JPGs, layered PSD files, and print-ready PDFs. If you need a different format, just ask and we’ll make sure you have it.",
    },
    {
      question: "Do you offer packages for multiple illustrations?",
      answer:
        "Yes, we do. Whether you need a few pieces or full-page spreads for every chapter, we offer flexible packages that fit different book types and budgets.",
    },
    {
      question: "Will the illustrations match my story’s mood?",
      answer:
        "Definitely. We learn about your story’s tone and audience before we start. Every detail, from colors to character expressions, is carefully chosen to match the feeling you want your readers to experience.",
    },
  ];

  const testimonials = [
    {
      text: "Nexell’s illustrator brought my graphic novel to life. The characters look exactly how I imagined. Great work.",
      name: "Jonas R.",
    },
    {
      text: "I’m new to children’s books, but Nexell made the illustration process easy and fun. I highly recommend them.",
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
    title: "Do Something Extraordinary with Nexell’s",
    highlightedText: "Book Illustrator Services in the USA - It’s Your Time to Stand Out",
    description: "A good story needs great pictures to match. The right artwork makes your story pop, whether you write children’s books or graphic novels. Our children's book illustrators work closely with you to create images that fit your words perfectly. We don’t do generic art. We draft drawings and designs that match your story’s feel and style. Your ideas guide us, and our artists bring them into the light.",
    bookCover: { title: "Book", accent: "Illustration" },
  };

  const contact = {
    title: "Let’s Talk About",
    highlightedText: "Your Book Illustration",
    description: "Nexell’s book illustrator team is here for you, whether you want a single cover or a fully illustrated book. Reach out to us today and let’s bring your story to life with art that connects.",
  };

  return (
    <BookWritingPage
      service="Book Illustrator"
      meta={{
        title: "Creative Book Illustrator in USA | Nexell Book Writing",
        description: "Bring your story to life with our skilled book illustrator. We create visuals that engage readers. Contact us today to start your illustration journey.",
      }}
      hero={hero}
      intro={intro}
      process={hiringProcess}
      highlights={highlights}
      features={features}
      faqs={faqs}
      faqImage={{ src: FaqImage, alt: "Illustrated book covers" }}
      testimonials={testimonials}
      contact={contact}
    />
  );
}
