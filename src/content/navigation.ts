export type NavSection = {
  id: string;
  label: string;
  inNav: boolean;
};

export const sections: NavSection[] = [
  { id: "about", label: "About", inNav: true },
  { id: "journey", label: "Journey", inNav: true },
  { id: "case-study", label: "Case study", inNav: true },
  { id: "principles", label: "Principles", inNav: false },
  { id: "stack", label: "Stack", inNav: true },
  { id: "work", label: "Work", inNav: true },
  { id: "contact", label: "Contact", inNav: true },
];

/**
 * Link to a home-page section that works from any page. From the home page itself the browser only
 * scrolls, because the path is the same and only the fragment changes.
 */
export function sectionHref(id: string): string {
  return `/#${id}`;
}

export const navSections = sections.filter((section) => section.inNav);
