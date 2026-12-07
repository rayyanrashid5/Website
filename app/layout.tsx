import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { isValidEmail, safeJsonLd } from "@/lib/utils";
import "lenis/dist/lenis.css";
import "./globals.css";

const siteUrl = SITE.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} — Web Designer & Developer`,
    template: `%s | ${SITE.name}`,
  },
  description: "WebsitesByRayyan presents a web design and development portfolio by Rayyan Rashid.",
  applicationName: "WebsitesByRayyan Portfolio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${SITE.name} — Web Designer & Developer`,
    description: "Web design and development portfolio by Rayyan Rashid.",
    siteName: "WebsitesByRayyan",
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: "Portfolio preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Web Designer & Developer`,
    description: "Web design and development portfolio by Rayyan Rashid.",
    images: [SITE.ogImage],
  },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12090D",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: siteUrl,
  ...(isValidEmail(SITE.email) ? { email: SITE.email } : {}),
  ...(SITE.cityLabel.includes("[") ? {} : { address: { "@type": "PostalAddress", addressLocality: SITE.cityLabel } }),
  sameAs: SOCIAL_LINKS.map((link) => link.href).filter((href) => href.startsWith("https://") || href.startsWith("http://")),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/images/wbr-logo-oxblood.png" as="image" fetchPriority="high" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip Intro</a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(personSchema) }} />
      </body>
    </html>
  );
}
