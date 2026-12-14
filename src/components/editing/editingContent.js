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
  [{ text: "Here is What Our Satisfied", className: "text-navy" }],
  [
    { text: "Clients Say", className: "text-navy" },
    { text: "About Us", className: "text-sage", accent: true },
  ],
];

export const expertHeading = (expertLine) => [
  [{ text: "We Have Experts for", className: "text-navy" }],
  [{ text: expertLine, className: "text-sage", accent: true }],
];
