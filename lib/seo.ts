import type { Metadata } from "next";

export const SITE_NAME = "XuXuClassMate";
export const SITE_URL = "https://www.xuxuclassmate.com";
export const SITE_TITLE = "XuXuClassMate — AI testing tools for QA teams";
export const SITE_DESCRIPTION =
  "Turn requirements into structured, reviewable test cases, and run them on pullable test databases. Test Development Engineer · AI testing.";

/** Stable id of the author node declared once in the root layout's JSON-LD. */
export const PERSON_ID = `${SITE_URL}/#person`;

/**
 * The share image built by app/og.png/route.tsx. Metadata never inherits an
 * image into a page that declares its own `openGraph`, so it is attached to
 * every page explicitly.
 */
export const SHARE_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: SITE_TITLE, type: "image/png" };

type PageMeta = {
  title: string;
  description: string;
  /** Path on the site, starting with "/". Resolved against the layout's `metadataBase`. */
  path: string;
  /** Notes are articles; every other page is a plain web page. */
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Metadata for one page.
 *
 * Next.js replaces `openGraph` and `twitter` wholesale instead of merging them
 * with the layout's, so a page that only sets `title` and `description` is
 * shared with the site-wide card and carries no canonical URL. Every page goes
 * through here so its link preview and its canonical are its own.
 */
export function pageMeta({ title, description, path, publishedTime, modifiedTime }: PageMeta): Metadata {
  const shared = { title, description, url: path, siteName: SITE_NAME, images: [SHARE_IMAGE] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, modifiedTime, authors: [SITE_NAME] }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

/** schema.org BreadcrumbList: `trail` runs from the section down to the current page. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
