import { profile } from "@/content/profile";
import { renderShareImage, shareImageSize } from "@/lib/seo/shareImage";

export const alt = `${profile.name}, ${profile.title}`;
export const size = shareImageSize;
export const contentType = "image/png";

/** The home page's share card: Juan's name on label tape and his core stack. */
export default async function OpenGraphImage() {
  return renderShareImage({
    tapes: [profile.firstName, profile.lastName],
    subtitle: `${profile.title}, ${profile.location}`,
    markers: profile.stack,
    note: profile.workMode,
  });
}
