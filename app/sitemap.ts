import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { NOTES } from "@/lib/notes";
import { SITE_URL } from "@/lib/seo";

// Static export friendly: emitted as /sitemap.xml at build.
export const dynamic = "force-static";

/**
 * Last day each page's content changed. Set by hand, not from the build time:
 * a date that moves on every deploy teaches Google to ignore all of them.
 */
const PAGES: Record<string, string> = {
  "/": "2026-12-25",
  "/products": "2026-12-25",
  "/about": "2026-12-22",
  "/ai-workflow": "2026-12-25",
  "/notes": "2026-12-22",
  "/open-source": "2026-12-22",
  "/stats": "2026-12-22",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const dated = [
    ...Object.entries(PAGES),
    ...PRODUCTS.map((p) => [`/products/${p.slug}`, p.updated]),
    ...NOTES.map((n) => [`/notes/${n.slug}`, n.updated]),
  ];
  return dated.map(([path, updated]) => ({ url: `${SITE_URL}${path}`, lastModified: updated }));
}
