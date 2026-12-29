import Book1 from "../../../public/homepage-assets/section-seven/book1.webp";
import Book2 from "../../../public/homepage-assets/section-seven/book2.webp";
import Book3 from "../../../public/homepage-assets/section-seven/book3.webp";
import Book4 from "../../../public/homepage-assets/section-seven/book4.webp";
import Book5 from "../../../public/homepage-assets/section-seven/book5.webp";
import Book6 from "../../../public/homepage-assets/section-seven/book6.webp";

import ServiceFiction from "../../../public/bookwriting-pages-assets/fiction-writing-assets/section-one/section-one-right.png";
import ServiceNonFiction from "../../../public/bookwriting-pages-assets/non-fiction-writing-assets/nonfiction-hero-books.webp";
import ServiceSelfHelp from "../../../public/bookwriting-pages-assets/self-help-writing-assets/selfhelp-hero-books.webp";
import ServiceChildren from "../../../public/bookwriting-pages-assets/children-book-writing-assets/children-hero-books.webp";
import ServiceBusiness from "../../../public/bookwriting-pages-assets/business-book-writing-assets/business-hero-mockup.webp";
import ServiceMemoir from "../../../public/bookwriting-pages-assets/memoir-writing-assets/memoir-hero-books.webp";
import ServiceAutobiography from "../../../public/bookwriting-pages-assets/autobiography-writing-assets/autobiography-hero-books.webp";
import ServiceBiography from "../../../public/bookwriting-pages-assets/biography-writing-assets/biography-hero-books.webp";
import ServiceIllustrator from "../../../public/bookwriting-pages-assets/book-illustrator-assets/illustrator-hero-books.webp";
import ServiceGhost from "../../../public/ghostwriting-page-assets/illustrations/ghost-book-set.webp";
import ServiceEbook from "../../../public/ebookwriting-page-assets/ebook-hero-books.webp";
import ServiceEditing from "../../../public/bookediting-page-assets/illustrations/editing-specialized-books.webp";
import ServiceProofreading from "../../../public/proofreading-page-assets/illustrations/proofreading-desk.webp";
import ServiceChildrenEditing from "../../../public/childrenbookediting-page-assets/illustrations/children-editing-desk.webp";
import ServiceFormatting from "../../../public/bookformatting-page-assets/illustrations/formatting-guide-set.webp";
import ServicePublishing from "../../../public/more-services-page-assets/bookpublishing-page-assets/illustrations/publishing-intro-books.webp";
import ServiceCoverDesign from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/illustrations/book-cover-intro-set.webp";
import ServiceMarketing from "../../../public/more-services-page-assets/bookmarketing-page-assets/illustrations/book-marketing-intro-set.webp";
import ServiceEbookMarketing from "../../../public/more-services-page-assets/ebookmarketing-page-assets/illustrations/marketing-intro-set.webp";
import ServiceEbookCover from "../../../public/more-services-page-assets/ebookcoverdesign-page-assets/illustrations/cover-intro-set.webp";

import Amazon from "../../../public/homepage-assets/section-two/amazon-kindle.png";
import IBookstore from "../../../public/homepage-assets/section-two/ibookstore.png";
import Kobo from "../../../public/homepage-assets/section-two/kobo.png";
import PlayStore from "../../../public/homepage-assets/section-two/playstore.png";
import Scribd from "../../../public/homepage-assets/section-two/scribd.png";

import Seal1 from "../../../public/homepage-assets/hero-section/banner-seal-white-1.png";
import Seal2 from "../../../public/homepage-assets/hero-section/banner-seal-white-2.png";
import Seal3 from "../../../public/homepage-assets/hero-section/banner-seal-white-3.png";
import Seal4 from "../../../public/homepage-assets/hero-section/banner-seal-white-4.png";

export const DISCOUNT_LABEL = "20% OFF";

export const HERO_BADGES = [
  { src: Seal1, alt: "Book Critics" },
  { src: Seal2, alt: "Goodreads Award" },
  { src: Seal3, alt: "Pulitzer Prize" },
  { src: Seal4, alt: "Booker Prize" },
];

export const WHY_CHOOSE_HEADING = [
  [
    { text: "Why", className: "text-navy" },
    { text: "Choose", className: "text-sage", accent: true },
  ],
  [
    { text: "INKSPIRE", className: "text-navy" },
    { text: "Book Writing?", className: "text-sage", accent: true },
  ],
];

export const STATS = [
  { value: 250, suffix: "+", label: "Authors Served" },
  { value: 100, suffix: "+", label: "Countries Reached" },
  { value: 20, suffix: "+", label: "Services Offered" },
  { value: 100, suffix: "%", label: "Satisfaction Rate" },
];

export const WORK_SAMPLES = [
  { img: Book1, title: "Fiction Writing", href: "/fiction-writing" },
  { img: Book2, title: "Memoir Writing", href: "/memoir-writing" },
  { img: Book3, title: "Business Book Writing", href: "/business-book-writing" },
  { img: Book4, title: "Children's Book Writing", href: "/children-book-writing" },
  { img: Book5, title: "Non-Fiction Writing", href: "/non-fiction-writing" },
  { img: Book6, title: "Autobiography Writing", href: "/autobiography-writing" },
];

/** One main illustration per service page, in menu order, for the "Check Out Our Work" carousel. */
export const SERVICE_SAMPLES = [
  { img: ServiceFiction, title: "Fiction Writing", href: "/fiction-writing" },
  { img: ServiceNonFiction, title: "Non-fiction Writing", href: "/non-fiction-writing" },
  { img: ServiceSelfHelp, title: "Self Help Writing", href: "/self-help-writing" },
  { img: ServiceChildren, title: "Children Book Writing", href: "/children-book-writing" },
  { img: ServiceBusiness, title: "Business Book Writing", href: "/business-book-writing" },
  { img: ServiceMemoir, title: "Memoir Writing", href: "/memoir-writing" },
  { img: ServiceAutobiography, title: "Autobiography Writing", href: "/autobiography-writing" },
  { img: ServiceBiography, title: "Biography Writing", href: "/biography-writing" },
  { img: ServiceIllustrator, title: "Book Illustrator", href: "/book-illustrator" },
  { img: ServiceGhost, title: "Ghost Writing", href: "/ghost-writing-services" },
  { img: ServiceEbook, title: "Ebook Writing", href: "/ebook-writing-services" },
  { img: ServiceEditing, title: "Book Editing", href: "/book-editing" },
  { img: ServiceProofreading, title: "Proofreading", href: "/proofreading" },
  { img: ServiceChildrenEditing, title: "Children Book Editing", href: "/children-book-editing" },
  { img: ServiceFormatting, title: "Book Formatting", href: "/book-formatting" },
  { img: ServicePublishing, title: "Book Publishing", href: "/book-publishing" },
  { img: ServiceCoverDesign, title: "Book Cover Design", href: "/book-cover-design" },
  { img: ServiceMarketing, title: "Book Marketing", href: "/book-marketing" },
  { img: ServiceEbookMarketing, title: "Ebook Marketing", href: "/ebook-marketing" },
  { img: ServiceEbookCover, title: "Ebook Cover Design", href: "/ebook-cover-design" },
];

export const PLATFORM_LOGOS = [
  { src: Amazon, alt: "Amazon Kindle" },
  { src: IBookstore, alt: "Apple Books" },
  { src: Kobo, alt: "Kobo" },
  { src: PlayStore, alt: "Google Play Books" },
  { src: Scribd, alt: "Scribd" },
  // No logo files yet: these show as text. Add `src` (an imported image) to show the real logo.
  { alt: "Goodreads" },
  { alt: "Barnes & Noble" },
  { alt: "IngramSpark" },
];
