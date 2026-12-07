"use client";

import { useEffect, useState } from "react";
import type { SectionLink } from "@/content/profile";

/** The id of the section the reader is in: the last one whose heading has passed the upper part of the screen. */
function useCurrentSection(sections: SectionLink[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return current;
}

/** A sticky list of the long read's sections on wide screens. The current one gets a red lamp. */
export function SectionRail({ sections }: { sections: SectionLink[] }) {
  const current = useCurrentSection(sections);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="sticky top-24 flex flex-col items-start gap-2.5">
        {sections.map((section) => {
          const isCurrent = section.id === current;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isCurrent ? "location" : undefined}
                className="cable-marker gap-2 text-data underline-offset-2 transition-transform hover:translate-x-0.5 hover:underline"
              >
                <span
                  aria-hidden
                  className={`size-2 shrink-0 rounded-full transition-colors ${
                    isCurrent ? "bg-red-hot shadow-[0_0_6px_var(--color-red-hot)]" : "bg-ink/25"
                  }`}
                />
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
