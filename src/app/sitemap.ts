import type { MetadataRoute } from "next";

// Set NEXT_PUBLIC_SITE_URL at build time once the production domain is known.
export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (!siteUrl) return [];
    return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
