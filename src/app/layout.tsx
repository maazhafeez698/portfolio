import type { Metadata, Viewport } from "next";
import { TabIcon } from "@/components/layout/tab-icon";
import { labels } from "@/content/labels";
import { site } from "@/content/site";
import { socialLinks } from "@/content/social-links";
import { fontVariables } from "@/lib/fonts";
import "devicon/devicon.min.css";
import "@/styles/globals.css";

const fullTitle = `${site.name}`;
const twitterHandle = socialLinks.find((s) => s.id === "x")?.handle;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: fullTitle, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  icons: { icon: "/favicon-gray.png" },
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title: fullTitle, description: site.description, locale: site.locale },
  twitter: { card: "summary_large_image", title: fullTitle, description: site.description, ...(twitterHandle && { creator: twitterHandle }) },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0e" },
    { media: "(prefers-color-scheme: light)", color: "#ebebeb" },
  ],
};

/** Runs before paint: applies the saved theme (dark by default) and flags that JS is available. */
const bootScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}document.documentElement.setAttribute("data-js","")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <TabIcon />
        <a className="skip" href="#main">
          {labels.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
