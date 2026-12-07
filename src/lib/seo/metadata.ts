import type { Metadata } from "next";
import { profile } from "@/content/profile";

/**
 * Open Graph fields every page shares. A page that sets its own `openGraph` replaces the layout's whole object
 * rather than merging with it, so each page spreads these in.
 */
export const sharedOpenGraph = { siteName: profile.name, locale: "en_GB" };

/** Search and link-preview metadata for a long-form page: its title, description and canonical path. */
export function articleMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title, description, type: "article", url: path },
  };
}
