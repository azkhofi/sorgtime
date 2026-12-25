import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/crack/", "/kemitraan/", "/jejaksorgum"].map((path) => ({
    url: "https://sorgtime.com" + path,
  }));
}
