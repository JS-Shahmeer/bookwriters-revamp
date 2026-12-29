import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../../public/logo/inkspire-stacked-light.png";
import { ArrowRight, ChevronRight, Mail } from "lucide-react";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  EMAIL,
  SOCIAL_LINKS,
} from "@/lib/navigation";
import { useQuotePopup } from "./QuotePopup";

const BOOK_WRITING = [
  { href: "/ghost-writing-services", label: "Ghost Writing" },
  { href: "/fiction-writing", label: "Fiction Writing" },
  { href: "/non-fiction-writing", label: "Non-fiction Writing" },
  { href: "/self-help-writing", label: "Self Help Writing" },
  { href: "/children-book-writing", label: "Children Book Writing" },
  { href: "/business-book-writing", label: "Business Book Writing" },
  { href: "/memoir-writing", label: "Memoir Writing" },
  { href: "/autobiography-writing", label: "Autobiography Writing" },
  { href: "/biography-writing", label: "Biography Writing" },
  { href: "/ebook-writing-services", label: "Ebook Writing" },
];

const EDITING_PUBLISHING = [
  { href: "/book-editing", label: "Book Editing" },
  { href: "/proofreading", label: "Proofreading" },
  { href: "/children-book-editing", label: "Children Book Editing" },
  { href: "/book-formatting", label: "Book Formatting" },
  { href: "/book-publishing", label: "Book Publishing" },
  { href: "/book-illustrator", label: "Book Illustrator" },
];

const DESIGN_MARKETING = [
  { href: "/book-cover-design", label: "Book Cover Design" },
  { href: "/ebook-cover-design", label: "Ebook Cover Design" },
  { href: "/book-marketing", label: "Book Marketing" },
  { href: "/ebook-marketing", label: "Ebook Marketing" },
];

const SOCIALS = [
  { href: SOCIAL_LINKS.facebook, label: "Facebook", icon: faFacebookF },
  { href: SOCIAL_LINKS.instagram, label: "Instagram", icon: faInstagram },
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", icon: faLinkedinIn },
];

// The footer shows the email address only.
const CONTACT_ITEMS = [{ icon: Mail, label: "Email us", value: EMAIL, href: `mailto:${EMAIL}` }];

const BOTTOM_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/contact-us", label: "Contact Us" },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

function ColumnTitle({ children }) {
  return (
    <>
      <h2 className="text-[15px] font-bold text-white sm:text-base">{children}</h2>
      <span aria-hidden="true" className="mt-2 block h-[3px] w-8 rounded-full bg-sage" />
    </>
  );
}

function ContactItem({ icon: Icon, label, value, href, external: opensNewTab }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sage/15 text-sage">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 text-sm">
        <span className="block text-xs text-white/55">{label}</span>
        {href ? (
          <a href={href} className="block break-words font-medium transition-colors hover:text-sage" {...(opensNewTab && external)}>
            {value}
          </a>
        ) : (
          <span className="block font-medium">{value}</span>
        )}
      </span>
    </li>
  );
}

function LinkColumn({ title, links }) {
  return (
    <div>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="mt-4 space-y-2 text-sm text-white/80">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group flex items-start gap-1.5 transition-colors xl:whitespace-nowrap hover:text-sage">
              <ChevronRight
                aria-hidden="true"
                className="mt-[3px] h-3 w-3 shrink-0 text-sage transition-transform group-hover:translate-x-0.5"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Inkspire Publisher logo (light version for the dark footer). */
function BrandMark() {
  return (
    <Link href="/" className="inline-block" aria-label="Inkspire Publisher home">
      <Image src={Logo} alt="Inkspire Publisher" className="h-20 w-auto object-contain lg:h-24" />
    </Link>
  );
}

/** Call-to-action band. Its own section, sitting above the footer on a light background. */
function QuoteBand() {
  const openQuote = useQuotePopup();

  return (
    <section className="bg-cream py-12 lg:py-20" aria-label="Get a free quote">
      <div className="mx-auto w-[88vw] max-w-[1600px]">
        <div className="flex flex-col gap-8 rounded-[20px] bg-[linear-gradient(100deg,#f6851e,#d8601a)] p-7 shadow-[0_24px_50px_rgba(53,32,36,0.25)] sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-14">
          <div>
            <span className="font-accent block text-2xl lg:text-[28px]" style={{ color: "var(--color-navy)" }}>
              Your story deserves to be told.
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white lg:text-[42px] lg:leading-tight">Ready to start your book?</h2>
            <div className="mt-3 max-w-[650px] text-base leading-7 text-white/95 lg:text-lg">
              Talk to a publishing consultant and get a free quote for writing, editing, design and marketing.
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={openQuote}
              className="inline-flex h-[67px] cursor-pointer items-center justify-center gap-3 rounded-lg bg-navy px-8 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get a Free Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SiteFooter() {
  return (
    <>
      <QuoteBand />

      <footer className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_circle_at_6%_80%,rgba(246,133,30,0.14),transparent_70%),radial-gradient(420px_circle_at_95%_92%,rgba(246,133,30,0.1),transparent_70%)]"
        />

        <div className="relative mx-auto grid w-[88vw] max-w-[1600px] grid-cols-2 gap-x-6 gap-y-8 py-8 lg:grid-cols-3 lg:py-10 xl:grid-cols-[minmax(0,2.3fr)_1fr_1fr_1fr] xl:gap-x-8">
          <div className="col-span-2 lg:col-span-3 xl:col-span-1 xl:pr-6">
            <BrandMark />
            <div className="mt-4 max-w-md text-sm leading-6 text-white/75">
              We help authors bring their stories to life through writing, editing, publishing and promotion. Let’s create
              something your readers will remember.
            </div>

            <span className="mt-5 block text-[15px] font-bold text-white">Get in Touch</span>
            <ul className="mt-3 space-y-3.5">
              {CONTACT_ITEMS.map((item) => (
                <ContactItem key={item.label} {...item} />
              ))}
            </ul>
          </div>

          <LinkColumn title="Book Writing" links={BOOK_WRITING} />
          <LinkColumn title="Editing & Publishing" links={EDITING_PUBLISHING} />

          <div className="contents lg:block">
            <LinkColumn title="Design & Marketing" links={DESIGN_MARKETING} />
            <div className="lg:mt-6">
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-white/65">Follow us</span>
              <ul className="mt-3 flex gap-2.5">
                {SOCIALS.map(({ href, label, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/10 transition hover:border-sage hover:bg-sage"
                      {...external}
                    >
                      <FontAwesomeIcon icon={icon} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative bg-[color-mix(in_srgb,var(--color-navy)_70%,black)]">
          <div className="mx-auto flex w-[88vw] max-w-[1600px] flex-col items-center justify-between gap-2 py-4 text-center text-sm text-white/65 lg:flex-row">
            <span>© {new Date().getFullYear()} Inkspire Publisher. All Rights Reserved.</span>
            <ul className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2">
              {BOTTOM_LINKS.map((link, index) => (
                <li key={link.href} className="flex items-center gap-3.5">
                  {index > 0 && <span aria-hidden="true" className="hidden size-1 rounded-full bg-sage sm:block" />}
                  <a href={link.href} className="text-white/80 transition-colors hover:text-sage">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
