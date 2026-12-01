"use client";

/* First-party analytics beacon -> open.xuxuclassmate.com /api/track.
   The owner silences their own browser by visiting any page with ?me=1
   (clear with ?me=0). Nothing identifying is sent — only path, language,
   device class, theme, referrer host and dwell time.
   Only the real site reports: local dev, preview builds and pages.dev copies
   never count as visits. */

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { detectLang } from "@/components/i18n";

const GW = "https://open.xuxuclassmate.com";
const SITE = "www";
const PRODUCTION_HOST = /(^|\.)xuxuclassmate\.com$/;

function isMuted(): boolean {
  if (!PRODUCTION_HOST.test(window.location.hostname)) return true;
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.get("me") === "1") localStorage.setItem("xxcm_notrack", "1");
    if (u.searchParams.get("me") === "0") localStorage.removeItem("xxcm_notrack");
    // 开关写入 localStorage 后立刻从地址栏去掉 me，避免测试参数一直挂在域名 URL 上
    if (u.searchParams.has("me")) {
      u.searchParams.delete("me");
      const qs = u.searchParams.toString();
      history.replaceState(null, "", `${u.pathname}${qs ? `?${qs}` : ""}${u.hash}`);
    }
    return localStorage.getItem("xxcm_notrack") === "1";
  } catch {
    return false;
  }
}

function deviceClass(): string {
  const w = window.innerWidth;
  return w < 768 ? "mobile" : w < 1024 ? "tablet" : "desktop";
}

export function Analytics() {
  const pathname = usePathname();
  const enter = useRef(0);
  const current = useRef("");

  // page view on every route change
  useEffect(() => {
    if (isMuted()) return;
    const theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    const body = JSON.stringify({
      event: "view",
      site: SITE,
      path: pathname,
      // Asked for at send time. The language held in context is still the "en"
      // default when this effect first runs (a child's effects run before the
      // provider's, which is where the real language is resolved), so every
      // visitor's first view used to be reported as English.
      lang: detectLang(),
      ref: document.referrer || "",
      device: deviceClass(),
      theme,
    });
    enter.current = Date.now();
    current.current = pathname;
    try {
      fetch(`${GW}/api/track`, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body,
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* ignore */
    }
  }, [pathname]);

  // dwell time on leaving the page (route change / tab hidden / unload)
  useEffect(() => {
    const sendLeave = () => {
      if (!enter.current || isMuted()) return;
      const dur = Date.now() - enter.current;
      enter.current = 0;
      const body = JSON.stringify({ event: "leave", site: SITE, path: current.current, dur });
      try {
        navigator.sendBeacon(`${GW}/api/track`, new Blob([body], { type: "text/plain" }));
      } catch {
        /* ignore */
      }
    };
    const onVis = () => {
      if (document.visibilityState === "hidden") sendLeave();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", sendLeave);
    return () => {
      sendLeave();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", sendLeave);
    };
  }, [pathname]);

  return null;
}
