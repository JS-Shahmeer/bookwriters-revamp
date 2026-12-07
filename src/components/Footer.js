"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/demo-logo/white.svg";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dot, Locate, Mail, MapPin, Phone } from "lucide-react";
import { accentLastWords } from "@/lib/text";

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-12 pb-6 bg-cover bg-no-repeat">
      <div className="global-container flex flex-col md:flex-row justify-between gap-12">
        {/* Logo + Description */}
        <div className="flex flex-col gap-4 md:w-1/5">
          <Link href="/">
            <Image
              src={Logo}
              alt="Logo"
              className="w-[180px] h-[60px] object-contain object-left"
            />
          </Link>
          <p className="text-sm text-slate-300 leading-relaxed">
            We help authors bring their stories to life through writing,
            publishing, and promotions. Let's create something impactful.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <Link
              target="_blank"
              href="https://www.facebook.com/nexellbookwriting/"
              className="hover:text-sage transition"
            >
              <FontAwesomeIcon icon={faFacebookF} className="w-4 h-4" />
            </Link>
            <Link
              target="_blank"
              href="https://www.instagram.com/nexell.book.writing"
              className="hover:text-sage transition"
            >
              <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
            </Link>
            <Link
              target="_blank"
              href="https://www.linkedin.com/company/nexell-book-writing/"
              className="hover:text-sage transition"
            >
              <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
            </Link>
            {/* <Link target="_blank" href="" className="hover:text-sage transition">
              <FontAwesomeIcon icon={faTwitter} className="w-4 h-4" />
            </Link> */}
          </div>
        </div>

        {/* Services Links */}
        <div className="flex flex-wrap gap-12 md:w-[78%]">
          {/* Book Writing */}
          <div className="flex flex-col gap-3 min-w-[160px]">
            <h4 className="text-lg poppins-semibold text-mustard">
              {accentLastWords("Book Writing")}
            </h4>
            <ul className="flex flex-col md:gap-6 md:flex-row text-sm text-slate-300">
              <div className="flex flex-col gap-2">
                <li>
                  <Link
                    href="/fiction-writing"
                    className="hover:text-mustard transition"
                  >
                    Fiction Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/non-fiction-writing"
                    className="hover:text-mustard transition"
                  >
                    Non-fiction Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/self-help-writing"
                    className="hover:text-mustard transition"
                  >
                    Self Help Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/children-book-writing"
                    className="hover:text-mustard transition"
                  >
                    Children book Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business-book-writing"
                    className="hover:text-mustard transition"
                  >
                    Business Book Writing
                  </Link>
                </li>
              </div>
              <div className="flex flex-col gap-2 md:mt-0 mt-2">
                <li>
                  <Link
                    href="/memoir-writing"
                    className="hover:text-mustard transition"
                  >
                    Memoir Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/autobiography-writing"
                    className="hover:text-mustard transition"
                  >
                    Autobiography Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/biography-writing"
                    className="hover:text-mustard transition"
                  >
                    Biography Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book-illustrator"
                    className="hover:text-mustard transition"
                  >
                    Book Illustrator
                  </Link>
                </li>
              </div>
            </ul>
          </div>

          {/* Editing */}
          <div className="flex flex-col gap-3 min-w-[160px]">
            <h4 className="text-lg poppins-semibold text-mustard">{accentLastWords("Editing")}</h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-300">
              <li>
                <Link
                  href="/book-editing"
                  className="hover:text-mustard transition"
                >
                  Book Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/proofreading"
                  className="hover:text-mustard transition"
                >
                  Proofreading
                </Link>
              </li>
              <li>
                <Link
                  href="/children-book-editing"
                  className="hover:text-mustard transition"
                >
                  Children Book Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/book-formatting"
                  className="hover:text-mustard transition"
                >
                  Book Formatting
                </Link>
              </li>
            </ul>
          </div>

          {/* Other Services */}
          <div className="flex flex-col gap-3 min-w-[160px]">
            <h4 className="text-lg poppins-semibold text-mustard">
              {accentLastWords("More Services")}
            </h4>
            <ul className="flex flex-col md:gap-6 md:flex-row text-sm text-slate-300">
              <div className="flex flex-col gap-2">
                <li>
                  <Link
                    href="/book-publishing"
                    className="hover:text-mustard transition"
                  >
                    Book Publishing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book-cover-design"
                    className="hover:text-mustard transition"
                  >
                    Book Cover Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book-marketing"
                    className="hover:text-mustard transition"
                  >
                    Book Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ebook-marketing"
                    className="hover:text-mustard transition"
                  >
                    Ebook Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ebook-cover-design"
                    className="hover:text-mustard transition"
                  >
                    Ebook Cover Design
                  </Link>
                </li>
                {/* <li>
                  <Link href="" className="hover:text-mustard transition">
                    Author Website
                  </Link>
                </li> */}
              </div>
              <div className="flex flex-col gap-2 md:mt-0 mt-6">
                <li>
                  <Link
                    href="/ghost-writing-services"
                    className="hover:text-mustard transition"
                  >
                    Ghost Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ebook-writing-services"
                    className="hover:text-mustard transition"
                  >
                    Ebook Writing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="hover:text-mustard transition"
                  >
                    Contact Us
                  </Link>
                </li>
              </div>
            </ul>
          </div>
        </div>
      </div>

      {/* Number, Address and Email */}
      <div className="mt-4 md:mt-8 flex flex-col gap-4 md:gap-2.5 text-slate-100 text-sm global-container">
        <div className="flex md:flex-row flex-col gap-4">
          {/* Phone */}
          <Link
            href="tel:+11234567890"
            className="hover:text-mustard transition"
          >
            <p className="flex items-center gap-3">
              <Phone className="inline" size={14} /> (123) 456-7890
            </p>
          </Link>

          {/* Email */}
          <Link
            href="mailto:demo@example.com"
            className="hover:text-mustard transition break-all"
          >
            <p className="flex items-center gap-2">
              <Mail className="inline" size={14} />
              demo@example.com
            </p>
          </Link>
        </div>

        {/* Address */}
        <Link
          // href="https://www.google.com/maps"
          href="https://www.google.com/maps"
          target="_blank"
          className="flex items-start gap-2 leading-relaxed hover:text-mustard transition"
        >
          <MapPin className="inline" size={14} />
          123 Demo Street, Suite 100, Demo City, United States
        </Link>
      </div>

      {/* Newsletter */}
      {/* <div className="global-container mt-10 flex items-center flex-col gap-4">
        <div className="md:text-base text-sm poppins-semibold text-mustard">
          Subscribe for updates and industry tips.
        </div>
        <form className="flex w-full max-w-md">
          <input
            type="email"
            placeholder="Your email"
            className="bg-white text-[#000] h-[36px] text-sm px-3 outline-none border border-gray-300 rounded-l w-full"
          />
          <button
            type="submit"
            className="bg-sage text-white px-4 py-2 rounded-r text-sm hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      </div> */}

      {/* Bottom */}
      <div className="md:px-20 px-10 grid grid-cols-1 md:grid-cols-3 items-center gap-3 pt-6 border-t border-slate-700 mt-10 md:mt-20">
        <div className="text-sm text-slate-300 order-1 md:text-left text-center">
          © {new Date().getFullYear()} Book Writing. All rights reserved.
        </div>
        <div className="text-sm text-slate-300 order-3 md:order-2 text-center">
          <Link
            href="https://www.optimal-itsolutions.com/"
            target="_blank"
            className="hover:text-mustard transition"
          >
            Powered By Optimal IT Solutions
          </Link>
        </div>
        <div className="text-sm text-slate-300 flex items-center justify-center gap-2 order-2 md:order-3 md:justify-end">
          <Link
            href="/privacy-policy"
            className="hover:text-mustard transition"
          >
            Privacy Policy
          </Link>
          <span>|</span>
          <Link
            href="/terms-and-conditions"
            className="hover:text-mustard transition"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
