import { allowIndexing, profile } from "../lib/profile";

export default function robots() {
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", profile.siteUrl).href,
  };
}
