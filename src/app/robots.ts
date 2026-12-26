import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: ["/founder", "/api/founder"] }],
    sitemap: "https://wankysoftware.com/sitemap.xml",
  };
}
