"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Logo from "../../public/demo-logo/white.svg";
import LogoDark from "../../public/demo-logo/dark.svg";
import { usePathname } from "next/navigation";
import { MENU_ITEMS, STATIC_LINKS } from "@/lib/navigation";

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("resize", handleResize);

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDesktopDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const toggleDropdown = (menu) => setOpenDropdown(openDropdown === menu ? null : menu);
  const toggleDesktopDropdown = (menu) =>
    setOpenDesktopDropdown(openDesktopDropdown === menu ? null : menu);

  const isBookPublishing = ["/book-publishing", "/book-cover-design", "/book-marketing", "/ebook-marketing", "/ebook-cover-design", "/contact-us"].includes(pathname);
  const activeState = isScrolled || isBookPublishing;

  const menuItems = MENU_ITEMS;
  const staticLinks = STATIC_LINKS;

  return (
    <header className="fixed top-2 w-full z-50">
      {/* Top Bar */}
      <div className="global-container hidden md:flex items-center justify-end gap-6 header-topbar-bg text-white text-xs rounded-full px-6 py-1.5 mb-2 w-max ml-auto poppins-medium">
        <a href="tel:+11234567890" className="hover:text-mustard transition">
          (123) 456-7890
        </a>
        <Link href="/contact-us" className="hover:text-mustard transition">
          Get a Free Quote
        </Link>
      </div>

      <div
        className={`global-container flex items-center justify-between rounded-full transition-all duration-300 ${
          activeState ? "backdrop-blur-[2px] header-scrolled-bg" : ""
        }`}
      >
        {/* Logo */}
        <Link href="/">
          <Image
            src={activeState ? LogoDark : Logo}
            alt="Logo"
            className={`w-[100px] h-[60px] object-contain py-[6px] ${
              activeState ? "" : ""
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex w-4/6 items-center justify-between gap-8" ref={dropdownRef}>
          {menuItems.map((menu, idx) => (
            <li 
              key={idx} 
              className="relative"
              onMouseEnter={() => setOpenDesktopDropdown(menu.title)}
              onMouseLeave={() => setOpenDesktopDropdown(null)}
            >
              <button
                className={`flex items-center cursor-pointer gap-1 ${
                  activeState
                    ? "text-sm text-navy hover:opacity-70 transition poppins-medium"
                    : "text-sm text-slate-200 hover:text-white transition poppins-medium"
                }`}
              >
                {menu.title}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`w-3 h-3 transition-transform ${
                    openDesktopDropdown === menu.title ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Hover Dropdown */}
              {openDesktopDropdown === menu.title && (
                <div className="absolute left-0 -mt-1 header-dropdown-bg backdrop-blur-md text-white shadow-lg rounded-md w-56 p-3 z-50">
                  <ul>
                    {menu.links.map((link, i) => (
                      <li key={i}>
                        <Link
                          href={link.href}
                          className="block px-3 py-2 hover:text-sage rounded text-sm"
                          onClick={() => setOpenDesktopDropdown(null)}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}

          {/* Static Links */}
          {staticLinks.map((link, idx) => (
            <li key={idx}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    activeState
                      ? "text-sm text-navy hover:opacity-70 transition poppins-medium"
                      : "text-sm text-slate-200 hover:text-white transition poppins-medium"
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={`${
                    activeState
                      ? "text-sm text-navy hover:opacity-70 transition poppins-medium"
                      : "text-sm text-slate-200 hover:text-white transition poppins-medium"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/contact-us"
          className={`${
            activeState
              ? "hidden lg:inline-block capitalize text-white bg-sage px-6 py-3.5 text-sm rounded-full transition poppins-semibold"
              : "hidden lg:inline-block capitalize text-navy bg-mustard px-6 py-3.5 text-sm rounded-full transition poppins-semibold"
          }`}
        >
          Get In Touch
        </Link>

        {/* Hamburger */}
        {!isMenuOpen && (
          <button className="lg:hidden text-white text-xl z-50" onClick={toggleMenu}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-mustard backdrop-blur-md text-white z-40 flex flex-col items-center justify-start pt-20 transition-transform duration-300 lg:hidden ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {isMenuOpen && (
          <button
            className="absolute top-6 right-6 text-white text-2xl z-50"
            onClick={toggleMenu}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        )}

        {/* Mobile Dropdowns */}
        <ul className="flex flex-col items-start gap-6 w-11/12 text-lg poppins-medium">
          {menuItems.map((menu, idx) => (
            <li key={idx} className="w-full">
              <button
                className="flex justify-between w-full text-left text-xl text-black"
                onClick={() => toggleDropdown(menu.title)}
              >
                {menu.title}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`w-4 h-4 transition ${
                    openDropdown === menu.title ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === menu.title && (
                <ul className="mt-2 ml-3 flex flex-col gap-2">
                  {menu.links.map((link, i) => (
                    <li key={i}>
                      <Link
                        href={link.href}
                        className="block text-base hover:text-sage transition text-black" 
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          {/* Static Mobile Links */}
          {staticLinks.map((link, idx) => (
            <li key={idx} className="w-full">
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xl hover:text-sage transition text-black"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="block text-xl hover:text-sage transition text-black"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <Link
          href="/contact-us"
          onClick={() => setIsMenuOpen(false)}
          className="mt-12 capitalize text-white bg-sage px-6 py-3.5 text-sm rounded-full transition"
        >
          Get In Touch
        </Link>
      </div>
    </header>
  );
};

export default Header;
