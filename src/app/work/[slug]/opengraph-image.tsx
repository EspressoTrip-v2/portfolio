import { notFound } from "next/navigation";
import { findProjectPage, profile } from "@/content/profile";
import { renderShareImage, shareImageSize } from "@/lib/seo/shareImage";

export const alt = `A project by ${profile.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

/** A project page's share card: the project's name on label tape, its tagline and its stack. */
export default async function OpenGraphImage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = findProjectPage(slug);
  if (!project) notFound();

  return renderShareImage({
    tapes: [project.name],
    subtitle: project.page.tagline,
    markers: project.stack.slice(0, 4),
    note: profile.name,
  });
}
