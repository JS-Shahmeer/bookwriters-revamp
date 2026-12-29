import { MENU_ITEMS, SOCIAL_LINKS, STATIC_LINKS } from "./navigation";

export const DOMAIN = "https://www.inkspirepublisher.com";
export const SITE_NAME = "Inkspire Publisher";
export const SHARE_IMAGE = `${DOMAIN}/og-image.jpg`;

/** Absolute URL of a page, without query string or hash. */
export function pageUrl(path = "/") {
  const clean = path.split(/[?#]/)[0];
  return `${DOMAIN}${clean === "/" ? "" : clean}`;
}

// Address and phone are left out until real ones replace the placeholders in navigation.js.
const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${DOMAIN}/#organization`,
  name: SITE_NAME,
  url: DOMAIN,
  sameAs: Object.values(SOCIAL_LINKS),
};

const SERVICES = [...MENU_ITEMS.flatMap((group) => group.links), ...STATIC_LINKS];

/** Organization on every page, plus Service and breadcrumbs on the service pages. */
export function pageSchema(path, description) {
  const graph = [ORGANIZATION];
  const service = SERVICES.find((link) => link.href === path);

  if (service) {
    const url = pageUrl(path);
    graph.push(
      {
        "@type": "Service",
        name: service.label,
        serviceType: service.label,
        description,
        url,
        areaServed: "US",
        provider: { "@id": ORGANIZATION["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: DOMAIN },
          { "@type": "ListItem", position: 2, name: service.label, item: url },
        ],
      }
    );
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
