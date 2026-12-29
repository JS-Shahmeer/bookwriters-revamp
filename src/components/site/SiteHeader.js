"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "../../../public/logo/inkspire-horizontal-book-light.png";
import LogoDark from "../../../public/logo/inkspire-horizontal-book-color.png";
import { MENU_ITEMS, STATIC_LINKS } from "@/lib/navigation";
import { QuoteButton } from "./Buttons";

function NavLink({ link, className, onClick }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

function DesktopNav() {
  const { pathname } = useRouter();
  const linkClass =
    "relative block whitespace-nowrap py-2 text-sm 2xl:text-[15px] text-white transition hover:text-sage poppins-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-sage after:transition-transform hover:after:scale-x-100";
  const activeClass = "after:scale-x-100";
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname === href);

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center justify-end gap-3 xl:gap-5 2xl:gap-8">
        <li>
          <Link href="/" className={`${linkClass} ${isActive("/") ? activeClass : ""}`}>
            Home
          </Link>
        </li>
        {MENU_ITEMS.map((menu) => (
          <li key={menu.title} className="group relative">
            <button type="button" className={`flex cursor-pointer items-center gap-1 ${linkClass}`}>
              {menu.title}
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <ul className="invisible absolute left-0 top-full z-50 mt-2 max-h-[425px] w-60 overflow-y-auto rounded-md bg-navy p-4 opacity-0 shadow-xl transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {menu.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded px-3 py-2 text-sm text-white transition hover:bg-white/10 hover:text-sage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
        {STATIC_LINKS.map((link) => (
          <li key={link.href}>
            <NavLink link={link} className={linkClass} />
          </li>
        ))}
        <li>
          <Link href="/contact-us" className={`${linkClass} ${isActive("/contact-us") ? activeClass : ""}`}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const TOGGLE_ID = "mobile-nav-toggle";

/*
 * The mobile menu works without JavaScript: a hidden checkbox (#mobile-nav-toggle) holds
 * the open state, labels open/close it and <details> expands each group. Phones can use
 * the menu the moment the HTML arrives instead of waiting for the page's JavaScript.
 * The open/close styles live in style.css (".mobile-nav").
 */
function MobileMenu({ onNavigate }) {
  return (
    <div id="mobile-nav" className="mobile-nav fixed inset-0 z-[60] lg:hidden">
      <label htmlFor={TOGGLE_ID} aria-hidden="true" className="mobile-nav-overlay absolute inset-0 bg-black/50" />
      <aside className="mobile-nav-panel absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <Link href="/" onClick={onNavigate}>
            <Image src={LogoDark} alt="Inkspire Publisher" className="h-12 w-auto object-contain" />
          </Link>
          <label htmlFor={TOGGLE_ID} aria-label="Close menu" className="cursor-pointer p-1 text-navy">
            <X className="h-6 w-6" />
          </label>
        </div>

        <ul className="flex-1 overflow-y-auto p-4 text-navy poppins-medium">
          <li>
            <Link href="/" onClick={onNavigate} className="block py-3">
              Home
            </Link>
          </li>
          {MENU_ITEMS.map((menu) => (
            <li key={menu.title}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 [&::-webkit-details-marker]:hidden">
                  {menu.title}
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mb-2 rounded-md bg-navy p-3">
                  {menu.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={onNavigate} className="block py-2 text-sm text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
          {STATIC_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink link={link} className="block py-3" onClick={onNavigate} />
            </li>
          ))}
          <li>
            <Link href="/contact-us" onClick={onNavigate} className="block py-3">
              Contact Us
            </Link>
          </li>
        </ul>
      </aside>
    </div>
  );
}

/** `solid` keeps the dark bar on pages with a light top, where white nav text would disappear. */
export default function SiteHeader({ solid = false }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleRef = useRef(null);
  const closeMenu = () => {
    if (toggleRef.current) toggleRef.current.checked = false;
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu (scroll locking is handled in CSS).
  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <input
        ref={toggleRef}
        id={TOGGLE_ID}
        type="checkbox"
        aria-label="Menu"
        aria-controls="mobile-nav"
        className="peer sr-only"
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled || solid ? "bg-navy/95 py-2 shadow-lg backdrop-blur-sm" : "py-5"
        }`}
      >
        <div className="mx-auto flex w-[92vw] items-center justify-between gap-6">
          <Link href="/" className="shrink-0">
            <Image src={Logo} alt="Inkspire Publisher" priority className="h-11 w-auto object-contain sm:h-12 lg:h-10 xl:h-12 2xl:h-14" />
          </Link>

          <div className="flex items-center gap-6 2xl:gap-10">
            <DesktopNav />
            <QuoteButton arrow className="hidden whitespace-nowrap !px-5 !py-2.5 text-sm xl:block" />
          </div>

          <label htmlFor={TOGGLE_ID} aria-label="Open menu" className="cursor-pointer p-1 text-white lg:hidden">
            <Menu className="h-7 w-7" />
          </label>
        </div>
      </header>
      <MobileMenu onNavigate={closeMenu} />
    </>
  );
}
