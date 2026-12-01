// 笔记代码示例里的 /api/orders/:id 等被 Google 当页面抓取。
// Cloudflare Pages _redirects 不支持 410，用 Pages Function 明确返回 Gone。
export async function onRequest(): Promise<Response> {
  return new Response("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
