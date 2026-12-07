import type { SocialLink } from "@/types";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
const canonicalSiteUrl = (() => {
  try {
    const parsed = new URL(configuredSiteUrl);
    return parsed.protocol === "https:" ? parsed.origin : "https://example.com";
  } catch {
    return "https://example.com";
  }
})();

/**
 * Replace bracketed values before launch. Keep personal/client claims factual.
 * SITE_URL should be your real canonical domain in production.
 */
export const SITE = {
  brand: "WbR.",
  name: "Rayyan Rashid",
  heroNameLines: ["RAYYAN", "RASHID"],
  role: "Web developer & social media marketer",
  tagline: "Thoughtful websites shaped by creativity and clear technology.",
  heroLead: "Modern websites that combine thoughtful design with smooth functionality.",
  cityLabel: "Worldwide",
  timeZone: "",
  email: "",
  availability: "Web projects / availability pending",
  siteUrl: canonicalSiteUrl,
  portraitImage: "/images/rayyan-rashid-portrait.png",
  portraitVideo: "", // Optional: e.g. "/media/portrait-loop.mp4". Keep muted and silent.
  heroVisual: "/images/hero-visual.svg",
  logoImage: "/images/wbr-logo-oxblood.png",
  ogImage: "/images/og-cover.svg",
  introKicker: "INDEPENDENT / WORLDWIDE",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rayyan-rashid1/" },
  { label: "Instagram", href: "https://www.instagram.com/rayyan._rashid/" },
  { label: "WhatsApp", href: "https://wa.me/923261819693" },
];
