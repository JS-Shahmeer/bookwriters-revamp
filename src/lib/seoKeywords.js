/**
 * Target keywords for every page: one primary phrase (in the title, H1, description and opening
 * paragraph) plus supporting phrases used naturally through the copy.
 * SiteLayout turns these into <meta name="keywords">. Update here, not in each page.
 * Only list a phrase once it actually appears in that page's copy.
 */
export const PAGE_KEYWORDS = {
  "/": {
    primary: "book writing services",
    secondary: ["ghostwriting services", "hire a ghostwriter", "book publishing services", "professional book writers"],
  },
  "/ghost-writing-services": {
    primary: "ghostwriting services",
    secondary: ["hire a ghostwriter", "book ghostwriter", "ghostwriter for hire"],
  },
  "/fiction-writing": {
    primary: "fiction writing services",
    secondary: ["fiction ghostwriter", "novel writing service"],
  },
  "/non-fiction-writing": {
    primary: "non-fiction book writing services",
    secondary: ["non-fiction ghostwriter", "non-fiction book writers", "write my non-fiction book"],
  },
  "/self-help-writing": {
    primary: "self-help book writing services",
    secondary: ["self-help ghostwriter", "write a self-help book", "self-help book writers"],
  },
  "/children-book-writing": {
    primary: "children's book writing services",
    secondary: ["children's book writers", "picture book writer"],
  },
  "/business-book-writing": {
    primary: "business book writing services",
    secondary: ["business book ghostwriter"],
  },
  "/memoir-writing": {
    primary: "memoir writing services",
    secondary: ["memoir ghostwriter", "hire a memoir writer"],
  },
  "/autobiography-writing": {
    primary: "autobiography writing services",
    secondary: ["autobiography writer", "autobiography ghostwriter"],
  },
  "/biography-writing": {
    primary: "biography writing services",
    secondary: ["biography writer"],
  },
  "/book-illustrator": {
    primary: "book illustration services",
    secondary: ["book illustrator", "hire a book illustrator", "custom book illustrations"],
  },
  "/ebook-writing-services": {
    primary: "ebook writing services",
    secondary: ["ebook writers", "ebook ghostwriter", "write an ebook"],
  },
  "/book-editing": {
    primary: "book editing services",
    secondary: ["professional book editors", "manuscript editing", "developmental editing", "line editing"],
  },
  "/proofreading": {
    primary: "proofreading services",
    secondary: ["book proofreading"],
  },
  "/children-book-editing": {
    primary: "children's book editing services",
    secondary: ["children's book editors", "picture book editing"],
  },
  "/book-formatting": {
    primary: "book formatting services",
    secondary: ["ebook formatting", "Kindle formatting"],
  },
  "/book-publishing": {
    primary: "book publishing services",
    secondary: ["self-publishing", "publishing packages"],
  },
  "/book-cover-design": {
    primary: "book cover design",
    secondary: ["custom book covers", "book cover designer"],
  },
  "/book-marketing": {
    primary: "book marketing services",
    secondary: ["book promotion", "author marketing"],
  },
  "/ebook-marketing": {
    primary: "ebook marketing services",
    secondary: ["ebook promotion", "ebook launch"],
  },
  "/ebook-cover-design": {
    primary: "ebook cover design",
    secondary: ["ebook covers", "Kindle cover design", "custom ebook covers"],
  },
  "/contact-us": {
    primary: "free book writing consultation",
    secondary: ["contact Inkspire Publisher"],
  },
};

export function keywordsFor(path) {
  const entry = PAGE_KEYWORDS[path];
  return entry ? [entry.primary, ...entry.secondary].join(", ") : "";
}
