import React from "react";
import Image from "next/image";
import { ArrowDownCircle } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { SOCIAL_LINKS } from "@/lib/navigation";
import { HERO_BADGES } from "@/components/site/siteContent";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import Book3D from "./Book3D";
import HeroVideo from "./HeroVideo";

const SOCIALS = [
  { href: SOCIAL_LINKS.facebook, icon: faFacebookF, label: "Facebook" },
  { href: SOCIAL_LINKS.instagram, icon: faInstagram, label: "Instagram" },
  { href: SOCIAL_LINKS.linkedin, icon: faLinkedinIn, label: "LinkedIn" },
];

export default function HeroBanner() {
  return (
    <section className="relative isolate flex min-h-[110vh] items-center overflow-hidden pb-16 pt-40 lg:pt-48">
      <HeroVideo className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />

      <div className="mx-auto grid w-[92vw] items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] xl:grid-cols-[80px_minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* Social column */}
        <div className="hidden flex-col items-center gap-6 text-white xl:flex">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-[22px] transition-transform duration-300 hover:-translate-y-1.5 hover:text-sage"
            >
              <FontAwesomeIcon icon={social.icon} />
            </a>
          ))}
          <span className="h-24 w-px bg-white/60" />
          <span className="text-sm tracking-widest [writing-mode:vertical-rl] poppins-medium">Scroll Down</span>
          <a href="#about" aria-label="Scroll to next section" className="animate-bounce text-white hover:text-sage">
            <ArrowDownCircle className="h-7 w-7" />
          </a>
        </div>

        {/* Copy */}
        <div className="text-white">
          <h1 className="text-5xl leading-[1.1] md:text-6xl xl:text-[76px]">
            Stories that <span className="text-sage">Sell,</span>
            <br />
            Authors that <span className="text-sage">Shine.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Complete book writing, editing, publishing and marketing services to help you turn your
            idea into a finished book your readers will love.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-8">
            {HERO_BADGES.map((badge) => (
              <Image key={badge.alt} src={badge.src} alt={badge.alt} className="h-16 w-16 object-contain" />
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-[30px]">
            <QuoteButton />
            <LiveChatButton />
          </div>
        </div>

        {/* 3D book */}
        <div className="flex justify-center lg:justify-end">
          <Book3D />
        </div>
      </div>
    </section>
  );
}
