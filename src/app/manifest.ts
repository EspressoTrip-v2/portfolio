import type { MetadataRoute } from "next";
import { pageColour } from "@/config/site";
import { profile } from "@/content/profile";

/** Name, colours and icons for browsers that save the site to a home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.title}`,
    short_name: profile.name,
    description: profile.metaDescription,
    start_url: "/",
    display: "browser",
    background_color: pageColour,
    theme_color: pageColour,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
