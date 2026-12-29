import RedPenEditing from "../../../public/proofreading-page-assets/section-three/18.webp";
import ReaderOnTablet from "../../../public/bookediting-page-assets/section-three/section-three-left.webp";
import TeamAtWork from "../../../public/ebookwriting-page-assets/section-one/section-one-left.png";
import HandHoldingEreader from "../../../public/more-services-page-assets/ebookmarketing-page-assets/section-two/13.webp";
import Typewriter from "../../../public/bookediting-page-assets/section-four/section-four-right.webp";
import OpenBookWithCoffee from "../../../public/more-services-page-assets/bookcoverdesign-page-assets/section-one/section-one-bg.webp";

export const SERVICE_ROW_IMAGES = [RedPenEditing, ReaderOnTablet];
export const OFFER_ROW_IMAGES = [TeamAtWork, HandHoldingEreader];
export const WHY_IMAGES = [Typewriter, OpenBookWithCoffee];

export const TESTIMONIAL_HEADING = [
  [
    { text: "Here is What", className: "text-sage" },
    { text: "Our Satisfied", className: "text-white [-webkit-text-stroke:1px_black]" },
  ],
  [
    { text: "Clients", className: "text-navy" },
    { text: "Say", className: "text-gray-400" },
    { text: "About Us", className: "text-sage", accent: true },
  ],
];

export const expertHeading = (expertLine) => [
  [
    { text: "We", className: "text-sage" },
    { text: "Have Experts", className: "text-white [-webkit-text-stroke:1px_black]" },
    { text: "for", className: "text-sage" },
  ],
  [{ text: expertLine, className: "text-navy", accent: true }],
];
