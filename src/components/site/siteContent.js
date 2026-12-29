import Book1 from "../../../public/homepage-assets/section-seven/book1.webp";
import Book2 from "../../../public/homepage-assets/section-seven/book2.webp";
import Book3 from "../../../public/homepage-assets/section-seven/book3.webp";
import Book4 from "../../../public/homepage-assets/section-seven/book4.webp";
import Book5 from "../../../public/homepage-assets/section-seven/book5.webp";
import Book6 from "../../../public/homepage-assets/section-seven/book6.webp";

import Amazon from "../../../public/homepage-assets/section-two/amazon.png";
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
    { text: "Why", className: "text-gray-400" },
    { text: "Choose", className: "text-sage", accent: true },
  ],
  [
    { text: "NEXELL", className: "text-black" },
    { text: "Book Writing?", className: "text-navy", accent: true },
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

export const PLATFORM_LOGOS = [
  { src: Amazon, alt: "Amazon" },
  { src: IBookstore, alt: "Apple Books" },
  { src: Kobo, alt: "Kobo" },
  { src: PlayStore, alt: "Google Play Books" },
  { src: Scribd, alt: "Scribd" },
];
