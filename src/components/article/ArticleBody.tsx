import type { ArticleSection } from "@/content/profile";
import { ReadingSection } from "./ReadingSection";

/** Long-form sections in one calm reading column: a plain heading and paragraphs at a readable measure. */
export function ArticleBody({ sections }: { sections: ArticleSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <ReadingSection key={section.id} id={section.id} title={section.title}>
          <div className="mt-4 max-w-[66ch] space-y-4 text-body">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </ReadingSection>
      ))}
    </>
  );
}
