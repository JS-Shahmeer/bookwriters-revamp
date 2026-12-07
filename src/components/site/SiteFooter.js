import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, PhoneOutgoing } from "lucide-react";
import { accentLastWords } from "@/lib/text";
import { ADDRESS, ADDRESS_HREF, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/navigation";
import Logo from "../../../public/demo-logo/white.svg";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/ghost-writing-services", label: "Ghost Writing" },
  { href: "/ebook-writing-services", label: "Ebook Writing" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

const SERVICE_LINKS = [
  { href: "/fiction-writing", label: "Fiction Writing" },
  { href: "/book-editing", label: "Book Editing" },
  { href: "/book-publishing", label: "Book Publishing" },
  { href: "/book-marketing", label: "Book Marketing" },
  { href: "/book-cover-design", label: "Book Cover Design" },
];

const CONTACT_ITEMS = [
  { icon: MapPin, label: "Location", value: ADDRESS, href: ADDRESS_HREF, external: true },
  { icon: PhoneOutgoing, label: "Phone", value: PHONE_DISPLAY, href: PHONE_HREF },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

const linkClass = "transition-opacity hover:opacity-70";

function LinkColumn({ title, links }) {
  return (
    <div>
      <h5 className="text-xl text-white">{accentLastWords(title)}</h5>
      <ul className="mt-5 space-y-3 text-sm text-white/85">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-navy pt-16 text-white">
      <div className="mx-auto grid w-[88vw] max-w-7xl gap-10 md:grid-cols-[4fr_2fr_2fr_4fr]">
        <div>
          <Link href="/">
            <Image src={Logo} alt="Demo Logo" className="h-[60px] w-[180px] object-contain object-left" />
          </Link>
          <p className="mt-5 text-sm text-white/80">
            We help authors bring their stories to life through writing, editing, publishing and
            promotion. Let’s create something your readers will remember.
          </p>
        </div>

        <LinkColumn title="Quick Links" links={QUICK_LINKS} />
        <LinkColumn title="Our Services" links={SERVICE_LINKS} />

        <div>
          <h5 className="text-xl text-white">{accentLastWords("Contact Info")}</h5>
          <ul className="mt-5 space-y-5 text-sm">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-start gap-3">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-sage" />
                <a
                  href={href}
                  className={`break-words ${linkClass}`}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span className="block text-white/60">{label}:</span>
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t border-white/15 py-6 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Nexell Book Writing. All Rights Reserved.
      </div>
    </footer>
  );
}
