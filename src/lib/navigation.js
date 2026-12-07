export const PHONE_DISPLAY = "(123) 456-7890";
export const PHONE_HREF = "tel:+11234567890";
export const EMAIL = "demo@example.com";
export const ADDRESS = "123 Demo Street, Suite 100, Demo City, United States";
export const ADDRESS_HREF = "https://www.google.com/maps";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/nexellbookwriting/",
  instagram: "https://www.instagram.com/nexell.book.writing",
  linkedin: "https://www.linkedin.com/company/nexell-book-writing/",
};

export const MENU_ITEMS = [
  {
    title: "Book Writing",
    links: [
      { href: "/fiction-writing", label: "Fiction Writing" },
      { href: "/non-fiction-writing", label: "Non-fiction Writing" },
      { href: "/self-help-writing", label: "Self Help Writing" },
      { href: "/children-book-writing", label: "Children Book Writing" },
      { href: "/business-book-writing", label: "Business Book Writing" },
      { href: "/memoir-writing", label: "Memoir Writing" },
      { href: "/autobiography-writing", label: "Autobiography Writing" },
      { href: "/biography-writing", label: "Biography Writing" },
      { href: "/book-illustrator", label: "Book Illustrator" },
    ],
  },
  {
    title: "Editing",
    links: [
      { href: "/book-editing", label: "Book Editing" },
      { href: "/proofreading", label: "Proofreading" },
      { href: "/children-book-editing", label: "Children Book Editing" },
      { href: "/book-formatting", label: "Book Formatting" },
    ],
  },
  {
    title: "More Services",
    links: [
      { href: "/book-publishing", label: "Book Publishing" },
      { href: "/book-cover-design", label: "Book Cover Design" },
      { href: "/book-marketing", label: "Book Marketing" },
      { href: "/ebook-marketing", label: "Ebook Marketing" },
      { href: "/ebook-cover-design", label: "Ebook Cover Design" },
    ],
  },
];

export const STATIC_LINKS = [
  { href: "/ghost-writing-services", label: "Ghost Writing" },
  { href: "/ebook-writing-services", label: "Ebook Writing" },
  // Blogs link hidden for now; restore this entry to bring it back.
  // { href: "https://www.nexellbookwriting.com/blog/", label: "Blogs", external: true },
];

/** Service dropdown options for every lead form, grouped like the main menu. */
export const SERVICE_GROUPS = [
  { title: "Writing", options: STATIC_LINKS.filter((link) => !link.external).map((link) => link.label) },
  ...MENU_ITEMS.map((group) => ({ title: group.title, options: group.links.map((link) => link.label) })),
  { title: "Other", options: ["Other / Not Sure Yet"] },
];

const serviceKey = (value) => value.toLowerCase().replace(/[’']s\b/g, "").replace(/[^a-z]/g, "");

/** Maps a page's service name (e.g. "Ghostwriting", "Children’s Book Editing") to its dropdown option, or "" when there is none. */
export function matchServiceOption(value = "") {
  const key = serviceKey(value);
  for (const group of SERVICE_GROUPS) {
    const match = group.options.find((option) => serviceKey(option) === key);
    if (match) return match;
  }
  return "";
}
