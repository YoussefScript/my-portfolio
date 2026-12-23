import type { MetadataRoute } from "next";

// The portfolio is public and has no private routes to hide from crawlers.
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: "*", allow: "/" },
    };
}
