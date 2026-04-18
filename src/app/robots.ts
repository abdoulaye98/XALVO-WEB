import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/en/account", "/fr/account"],
      },
    ],
    sitemap: "https://xalvo.com/sitemap.xml",
  };
}

