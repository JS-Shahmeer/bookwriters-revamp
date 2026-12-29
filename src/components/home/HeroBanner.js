import React from "react";
import Image from "next/image";
import { ArrowDownCircle } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { SOCIAL_LINKS } from "@/lib/navigation";
import { HERO_BADGES } from "@/components/site/siteContent";
import TrustedBy from "@/components/site/TrustedBy";
import { LiveChatButton, QuoteButton } from "@/components/site/Buttons";
import HeroBook from "../../../public/homepage-assets/hero-section/hero-book-mockup.png";
import HeroVideo from "./HeroVideo";

const SOCIALS = [
  { href: SOCIAL_LINKS.facebook, icon: faFacebookF, label: "Facebook" },
  { href: SOCIAL_LINKS.instagram, icon: faInstagram, label: "Instagram" },
  { href: SOCIAL_LINKS.linkedin, icon: faLinkedinIn, label: "LinkedIn" },
];

export default function HeroBanner() {
  return (
    <section className="relative isolate flex min-h-screen flex-col overflow-hidden pt-28 lg:pt-32">
      <HeroVideo className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />

      <div className="flex flex-1 items-center py-8">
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
                className="text-[20px] transition-transform duration-300 hover:-translate-y-1.5 hover:text-sage"
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
            <span className="h-20 w-px bg-white/60" />
            <span className="text-sm tracking-widest [writing-mode:vertical-rl] poppins-medium">Scroll Down</span>
            <a href="#about" aria-label="Scroll to next section" className="animate-bounce text-white hover:text-sage">
              <ArrowDownCircle className="h-7 w-7" />
            </a>
          </div>

          {/* Copy */}
          <div className="text-white">
            <h1 className="text-5xl leading-[1.1] md:text-6xl xl:text-[clamp(3.5rem,7.5vh,76px)]">
              Stories that <span>Sell,</span>
              <br />
              Authors that <span>Shine.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Book writing services, ghostwriting, editing, publishing and marketing for authors in the USA. Tell us your idea and we will turn it into a book readers will enjoy.
            </p>

            <div className="mt-6 flex flex-nowrap items-center justify-between gap-3 sm:justify-start sm:gap-8">
              {HERO_BADGES.map((badge) => (
                <Image key={badge.alt} src={badge.src} alt={badge.alt} className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16" />
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-[30px]">
              <QuoteButton label="Start My Project" arrow />
              <LiveChatButton icon />
            </div>
          </div>

          {/* Book mockup */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src={HeroBook}
              alt="Your Story, Our Words: a hardcover book beside pens and a candle"
              priority
              sizes="(min-width: 1024px) 480px, 80vw"
              className="h-auto max-h-[38vh] w-auto max-w-full animate-float lg:max-h-[56vh] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      <TrustedBy />
    </section>
  );
}
