import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { writeUps } from "@/content/profile";
import { CV_PDF_PATH } from "@/lib/cv/file";

/**
 * Every URL search engines should index. The home URL has no trailing slash, to match the canonical tag.
 * There is no lastModified: a build date would change on every deploy, and Google ignores lastmod it can't trust.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const homeUrl = siteUrl.origin;
  const cvUrl = new URL(CV_PDF_PATH, siteUrl).toString();
  const writeUpUrls = writeUps().map((writeUp) => new URL(writeUp.path, siteUrl).toString());

  return [
    { url: homeUrl, changeFrequency: "monthly", priority: 1 },
    ...writeUpUrls.map((url) => ({ url, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: cvUrl, changeFrequency: "monthly", priority: 0.8 },
  ];
}
