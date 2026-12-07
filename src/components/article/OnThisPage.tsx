import type { SectionLink } from "@/content/profile";

/** Jump links to a long read's sections, as yellow cable markers. */
export function OnThisPage({ sections }: { sections: SectionLink[] }) {
  return (
    <nav aria-labelledby="on-this-page" className="mt-8">
      <p id="on-this-page" className="mb-3 text-small font-bold text-ink-2">
        On this page
      </p>
      <ul className="flex flex-wrap gap-2.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="cable-marker text-data underline-offset-2 transition-transform hover:-translate-y-0.5 hover:underline"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
