import { siteUrl } from "@/config/site";
import { education, experience, languages, profile, skillGroups } from "@/content/profile";

/** A schema.org object, written as plain JSON for a `<script type="application/ld+json">` tag. */
export type StructuredData = Record<string, unknown>;

/** The home URL without a trailing slash, matching the canonical tag and the sitemap. */
const homeUrl = siteUrl.origin;

/**
 * Stable ids let the graph's nodes point at each other, and let other pages point at Juan,
 * instead of repeating the same Person in every node.
 */
const PERSON_ID = new URL("/#person", siteUrl).toString();
const WEBSITE_ID = new URL("/#website", siteUrl).toString();

/** Juan as a schema.org Person, so search engines can tie the site to his profiles and roles. */
function personJsonLd(): StructuredData {
  const currentRoles = experience.filter((role) => role.end === "Present");
  const skills = new Set([...profile.stack, ...skillGroups.flatMap((group) => group.items)]);

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    jobTitle: profile.title,
    description: profile.metaDescription,
    url: homeUrl,
    image: new URL("/juan.jpg", siteUrl).toString(),
    email: profile.links.email.href,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.address.locality,
      addressRegion: profile.address.region,
      addressCountry: profile.address.country,
    },
    hasOccupation: {
      "@type": "Occupation",
      name: profile.title,
      occupationLocation: { "@type": "Country", name: profile.address.countryName },
      skills: profile.stack.join(", "),
    },
    worksFor: currentRoles.map((role) => ({
      "@type": "Organization",
      name: role.company,
      url: role.links?.[0]?.href,
    })),
    alumniOf: education.map((school) => ({ "@type": "EducationalOrganization", name: school.issuer })),
    knowsLanguage: languages.map((language) => language.name),
    knowsAbout: [...skills],
    sameAs: [profile.links.linkedin.href, profile.links.github.href],
  };
}

/** What a long-form page is about, for its Article data. */
export type ArticleFacts = {
  path: string;
  headline: string;
  description: string;
  keywords: string[];
};

/**
 * A long-form page as a schema.org Article written by Juan. The author carries his name and URL as well as
 * his id, because search engines don't reliably follow an id to another page.
 */
export function articleJsonLd({ path, headline, description, keywords }: ArticleFacts): StructuredData {
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline,
    description,
    inLanguage: "en",
    keywords: keywords.join(", "),
    image: new URL(`${path}/opengraph-image`, siteUrl).toString(),
    author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: homeUrl },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/** One step in a breadcrumb trail: its visible name and its path on this site. */
export type Crumb = { name: string; path: string };

/** A breadcrumb trail as a schema.org BreadcrumbList, which Google can show in place of the URL. */
export function breadcrumbJsonLd(trail: Crumb[]): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      // The home crumb uses the bare origin, like the canonical tag; every other path resolves against it.
      item: crumb.path === "/" ? homeUrl : new URL(crumb.path, siteUrl).toString(),
    })),
  };
}

/**
 * The home page's graph: the site, the profile page and Juan himself.
 * Google reads a ProfilePage whose main entity is a Person as a profile, which can earn a profile result.
 */
export function homeJsonLd(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: homeUrl,
        name: profile.name,
        description: profile.metaDescription,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": new URL("/#profile", siteUrl).toString(),
        url: homeUrl,
        name: `${profile.name} — ${profile.title}`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      personJsonLd(),
    ],
  };
}
