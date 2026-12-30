import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme";
import { I18nProvider, T } from "@/components/i18n";
import { Analytics } from "@/components/analytics";
import { ClientErrorBoundary } from "@/components/client-error-boundary";
import { PERSON_ID, SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

// Sets the theme class before first paint so there is no light-mode flash.
const NO_FLASH = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark')document.documentElement.classList.add('dark');var langs=['en','zh','ar','fr','ru','es'];var l=localStorage.getItem('lang');if(langs.indexOf(l)<0){l=(navigator.languages&&navigator.languages[0]||navigator.language||'en').toLowerCase().split('-')[0];}if(langs.indexOf(l)<0)l='en';var d=document.documentElement;d.dataset.lang=l;d.lang=l==='zh'?'zh-CN':l;d.dir=l==='ar'?'rtl':'ltr';}catch(e){}})();`;

// Structured data: the site + its author, for search engines and rich results.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: ["en", "zh", "ar", "fr", "ru", "es"],
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      jobTitle: "Test Development Engineer",
      url: SITE_URL,
      sameAs: [
        "https://github.com/XuXuClassMate",
        "https://github.com/InnoNestX",
        "https://hub.docker.com/u/xuxuclassmate",
        "https://clawhub.ai/xuxuclassmate",
      ],
    },
  ],
};

// 明确写出 viewport,避免 iPhone Chrome 按桌面宽度缩放或把首屏裁成空白。
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

// Site-wide fallback (the 404 page, anything without its own). Each page sets its
// own title, canonical and link preview through pageMeta() in lib/seo.ts; a
// canonical here would be inherited by every page and point them all at "/".
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The site has its own dark theme; Dark Reader recolours it and drops icon tints and chart lines. */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <I18nProvider>
            <Analytics />
            <a href="#main-content" className="skip-link">
              <T en="Skip to content" zh="跳到主要内容" ar="تخطَّ إلى المحتوى" fr="Aller au contenu" ru="Перейти к содержимому" es="Saltar al contenido" />
            </a>
            <SiteNav />
            <ClientErrorBoundary>
              <main id="main-content">{children}</main>
            </ClientErrorBoundary>
            <SiteFooter />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
