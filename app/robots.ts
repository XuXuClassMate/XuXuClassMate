import type { MetadataRoute } from "next";

// Static export friendly: emitted as /robots.txt at build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /api/ 不是页面（含笔记代码里的 /api/orders/:id）；/cdn-cgi/ 是 Cloudflare 内部路径
      disallow: ["/api/", "/cdn-cgi/"],
    },
    sitemap: "https://www.xuxuclassmate.com/sitemap.xml",
    host: "https://www.xuxuclassmate.com",
  };
}
