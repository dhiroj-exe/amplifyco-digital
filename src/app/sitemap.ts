import type { MetadataRoute } from "next";

const SITE_URL = "https://www.amplifycodigital.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceRoutes = [
    "/services/website-development",
    "/services/digital-marketing",
    "/services/business-automation",
    "/services/seo",
    "/services/social-media-marketing",
    "/amplifyflow",
  ];

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
