// One place for the things that appear on every page and change rarely.

export const SITE_URL = "https://thelawagent.com";
export const SITE_NAME = "The Law Agent";

/** The one call to action, everywhere: "Book a Discovery Call". The self-serve "Build Your Agent"
 *  link was removed Dec 28 2026 (David: clients do not register and build online). */
export const DISCOVERY_CALL_LINK = "https://cal.com/therealdaveo/dbdo-consultation";

export const PARENT_SITE = "https://apolloclaw.ai";
export const CONTACT_EMAIL = "hello@apolloclaw.ai";
export const CONTACT_PHONE = "516-814-9976";

export const NAV_LINKS = [
  { label: "What It Does", href: "/how-it-works" },
  { label: "Who It's For", href: "/for-law-firms" },
  { label: "Results", href: "/#results" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * The audience pages, used by the nav, the footer, and the sitemap.
 *
 * These four are the answers to the intake's own first question - who the agent works for -
 * because that split changes the product more than practice area does. A firm's agent writes
 * for clients, an in-house agent writes for colleagues, and a business with no lawyer on staff
 * needs it to be markedly more careful about where it stops.
 */
export const AUDIENCES = [
  { slug: "for-law-firms", label: "For Law Firms" },
  { slug: "for-in-house", label: "For In-House Teams" },
  { slug: "for-businesses", label: "For Businesses Without Counsel" },
  { slug: "for-contracts-teams", label: "For Contracts & Compliance" },
];

/** Breadcrumb JSON-LD for an interior page. */
export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

/** The metadata every interior page repeats, minus the words. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      title: opts.title,
      description: opts.description,
      url,
      images: [
        { url: `${SITE_URL}/images/og-image.jpg`, width: 1200, height: 630, alt: SITE_NAME },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: opts.title,
      description: opts.description,
      images: [`${SITE_URL}/images/og-image.jpg`],
    },
  };
}
