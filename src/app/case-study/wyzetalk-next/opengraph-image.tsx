import { caseStudy, profile } from "@/content/profile";
import { renderShareImage, shareImageSize } from "@/lib/seo/shareImage";

export const alt = `${caseStudy.name} case study by ${profile.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

/** The case study's share card: the platform's name on label tape and its stack. */
export default async function OpenGraphImage() {
  return renderShareImage({
    tapes: caseStudy.name.split(" "),
    subtitle: "Case study: a multi-tenant, event-driven TypeScript platform",
    markers: caseStudy.stack.slice(0, 4),
    note: profile.name,
  });
}
