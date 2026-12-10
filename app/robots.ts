import type { MetadataRoute } from "next";

// Static export friendly: emitted as /robots.txt at build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /cdn-cgi/ 是 Cloudflare 内部路径,屏蔽即可。
      // 注意:/api/* 这些假接口路径(含笔记代码里的 /api/orders/:id)不再 disallow。
      // 之前 disallow 会让 Googlebot 抓不到它们的 410 Gone / noindex,结果反而永远
      // 从索引里清不掉(robots 屏蔽 ≠ 删除索引)。放行后,Googlebot 能抓到
      // functions/api/[[path]].ts 返回的 410 Gone —— 这才是把它们移出索引的正确信号。
      disallow: ["/cdn-cgi/"],
    },
    sitemap: "https://www.xuxuclassmate.com/sitemap.xml",
    host: "https://www.xuxuclassmate.com",
  };
}
