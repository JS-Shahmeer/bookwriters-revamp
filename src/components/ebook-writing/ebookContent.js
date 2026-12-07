import { Briefcase, Lightbulb, ListTree, Megaphone, NotebookPen, PenLine, Search } from "lucide-react";
import HeroBook from "../../../public/ebookwriting-page-assets/section-three/right-book.png";
import WritingDesk from "../../../public/ebookwriting-page-assets/hero-section/1.webp";
import ReaderOnTablet from "../../../public/bookediting-page-assets/section-three/section-three-left.webp";
import BookStack from "../../../public/bookformatting-page-assets/section-two/2.webp";

export const SERVICE = "Ebook Writing";

export const HERO = {
  title: "Ebook Writing",
  subtitle: "Professional Ebook Writing That Turns Your Ideas Into a Finished Digital Book.",
  paragraphs: [
    "A great ebook does more than fill pages. It teaches, persuades or inspires, and it keeps readers scrolling from the first screen to the last.",
    "Nexell’s ebook writers turn your notes, recordings, expertise or half-finished drafts into a polished digital manuscript with a clear structure and a voice that sounds like you.",
  ],
  image: HeroBook,
  imageAlt: "Hardcover book written by Nexell Book Writing",
};

export const OVERVIEW = {
  eyebrow: "Service Overview",
  title: "From Idea to Ebook, Without the Overwhelm.",
  image: WritingDesk,
  imageAlt: "Writer typing an ebook draft on a laptop beside an open notebook",
  cta: "Get a Free Quote",
  paragraphs: [
    "You may know exactly what you want to say but not how to organize it. Or you have years of experience, scattered notes, blog posts and voice memos that still need a shape.",
    "We build your ebook from the ground up: sharpening the concept, mapping the outline, writing every chapter and refining the tone until the manuscript is ready for editing, design and publishing.",
  ],
};

export const INCLUDED = {
  eyebrow: "What’s Included",
  title: "Everything Your Ebook Needs to Become a Real Manuscript.",
  text: "From the first concept call to a clean final file, we shape your ideas into an ebook that feels focused, useful and ready for the next stage.",
  cta: "Start My Ebook",
  items: [
    {
      icon: Lightbulb,
      title: "Ebook Concept Development",
      text: "We turn your idea into a clear concept with a defined reader, purpose, angle and promise.",
    },
    {
      icon: Search,
      title: "Research & Content Planning",
      text: "We organize your knowledge, interviews and existing material into a content plan that guides the reader.",
    },
    {
      icon: ListTree,
      title: "Chapter Outline",
      text: "A chapter-by-chapter roadmap so your ebook flows naturally from the introduction to the final page.",
    },
  ],
};

export const WRITING = {
  eyebrow: "Professional Ebook Writing",
  title: "Clear, Engaging Writing Built for Digital Readers.",
  image: ReaderOnTablet,
  imageAlt: "Reader holding a tablet with an ebook open",
  cta: "Talk to an Ebook Writer",
  paragraphs: [
    "Our writers craft your manuscript for people who scan, skim and read across phones, tablets and Kindles, with short sections, strong headings and no wasted words.",
    "Every chapter is written to match you, your brand and the reader you want to reach. You review the drafts, share feedback and shape the final manuscript before it moves on to editing and formatting.",
  ],
};

export const AUDIENCE = {
  eyebrow: "Who This Is For",
  title: "Ebook Writing for Authors, Experts, and Brands.",
  cta: "Discuss My Ebook Idea",
  cards: [
    {
      icon: Megaphone,
      title: "Coaches & Consultants",
      text: "Turn your framework or expertise into a lead magnet, paid guide, course companion or authority-building ebook.",
    },
    {
      icon: Briefcase,
      title: "Entrepreneurs & Business Owners",
      text: "Transform your industry know-how or brand story into a polished ebook that builds trust and credibility.",
    },
    {
      icon: PenLine,
      title: "First-Time Authors",
      text: "Start your publishing journey with a focused, digital-first book before moving on to a full-length print title.",
    },
    {
      icon: NotebookPen,
      title: "Content Creators & Bloggers",
      text: "Convert your articles, scripts or newsletters into one cohesive ebook that feels like a finished product.",
    },
  ],
};

export const PROCESS = {
  eyebrow: "How It Works",
  title: "A Clear Process From Blank Page to Finished Draft.",
  cta: "Get a Free Quote",
  steps: [
    { title: "Discovery", text: "We learn about your goals, audience, message and the purpose of your ebook." },
    { title: "Strategy & Outline", text: "We set the structure, chapter flow and key ideas before a single page is written." },
    { title: "Content Gathering", text: "You share notes, interviews, recordings, research or any existing material." },
    { title: "Drafting", text: "Our writers build the manuscript chapter by chapter, keeping it clear and useful." },
    { title: "Final Manuscript", text: "You receive a complete ebook ready for editing, formatting, design and publishing." },
  ],
};

export const DELIVERABLES = {
  eyebrow: "Deliverables & Service Scope",
  title: "What You Receive.",
  image: BookStack,
  imageAlt: "Stack of finished books on a sunny windowsill",
  items: [
    "Ebook concept and positioning direction",
    "Detailed chapter outline",
    "Professionally written ebook manuscript",
    "Voice and tone matched to you",
    "Reader-focused structure",
    "Unlimited review and revision support",
    "Clean final manuscript ready for editing and formatting",
    "Guidance on ebook publishing, cover design and distribution",
  ],
};

export const FAQS = [
  {
    question: "Do I need a fully formed idea before hiring an ebook writer?",
    answer:
      "No. Bring us a rough idea, notes, recordings, existing content or just a goal. We shape the concept and build the structure before any writing begins.",
  },
  {
    question: "Will the ebook sound like me?",
    answer:
      "Yes. We work closely with you to capture your voice, audience and brand so the finished ebook feels authentic, never generic.",
  },
  {
    question: "Can you turn my blog posts or content into an ebook?",
    answer:
      "Yes. We restructure existing content into a cohesive ebook that reads like a complete digital product, not a collection of copied posts.",
  },
  {
    question: "How long does it take to write an ebook?",
    answer:
      "It depends on length, research and how much material you already have, but most of our ebooks are completed within 3 to 6 weeks.",
  },
  {
    question: "Are revisions included?",
    answer: "Definitely. Reviews and revisions are built into every stage of our process so you’re fully satisfied with the result.",
  },
  {
    question: "Do you help with publishing as well?",
    answer:
      "Yes. We guide you through formatting, cover design, publishing platforms like Kindle, Kobo and Apple Books, and promotion.",
  },
];

export const CTA = {
  title: "Your Ebook Idea Deserves to Become Something Real.",
  text: "You bring the knowledge, message or story. We’ll turn it into a clear, professional ebook your readers can trust, finish and remember.",
};

export const CONTACT = {
  eyebrow: "Start Your Ebook Journey",
  title: "Professional Ebook Writing, Editing, Design, and Publishing Services.",
  text: "Nexell Book Writing helps authors, entrepreneurs, coaches and brands turn ideas into polished, publication-ready ebooks. Share your project details and our team will recommend the right path for writing, editing, cover design, publishing and distribution.",
};
