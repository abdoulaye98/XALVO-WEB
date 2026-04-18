import type { MetadataRoute } from "next";
import { WORK_CASE_SLUGS } from "@/data/workPortfolio";

const baseUrl = "https://xalvo.com";

const locales = ["en", "fr"] as const;

const localizedStaticPaths = [
  "",
  "/about",
  "/contact",
  "/services",
  "/services/brand-identity",
  "/services/graphic-design",
  "/services/social-media-design",
  "/services/web-design",
  "/services/ui-ux-design",
  "/services/plugin-development",
  "/work",
  "/shop",

  // Geo authority
  "/design-agency-mali",
  "/branding-agency-mali",
  "/graphic-design-africa",
  "/creative-agency-bamako",
  "/agence-design-mali",
  "/agence-branding-afrique",
  "/agence-graphique-afrique",
  "/agence-creative-bamako",
] as const;

const productSlugs = ["grid-ritual", "brief-to-board", "launch-season-kit"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of localizedStaticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${p}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: p === "" ? 1 : 0.7,
      });
    }

    for (const slug of WORK_CASE_SLUGS) {
      entries.push({
        url: `${baseUrl}/${locale}/work/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const slug of productSlugs) {
      entries.push({
        url: `${baseUrl}/${locale}/shop/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}

