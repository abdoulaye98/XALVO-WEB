import { getTranslations } from "next-intl/server";

export const SERVICE_SLUGS = [
  "brand-identity",
  "graphic-design",
  "social-media-design",
  "web-design",
  "ui-ux-design",
  "plugin-development",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceCardItem = {
  slug: string;
  label: string;
  blurb: string;
  index: number;
};

const labelKey: Record<ServiceSlug, string> = {
  "brand-identity": "brandIdentity",
  "graphic-design": "graphicDesign",
  "social-media-design": "socialMediaDesign",
  "web-design": "webDesign",
  "ui-ux-design": "uiUxDesign",
  "plugin-development": "pluginDevelopment",
};

const blurbKey: Record<ServiceSlug, string> = {
  "brand-identity": "brandIdentity",
  "graphic-design": "graphicDesign",
  "social-media-design": "socialMediaDesign",
  "web-design": "webDesign",
  "ui-ux-design": "uiUxDesign",
  "plugin-development": "pluginDevelopment",
};

/** Localized labels + blurbs for marketing cards (home stack, /services index). */
export async function getServiceCardItems(): Promise<ServiceCardItem[]> {
  const t = await getTranslations("services");
  return SERVICE_SLUGS.map((slug, i) => ({
    slug,
    index: i + 1,
    label: t(labelKey[slug]),
    blurb: t(`blurbs.${blurbKey[slug]}`),
  }));
}
