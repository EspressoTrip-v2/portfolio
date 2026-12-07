import type { ReactNode } from "react";
import type { SectionLink } from "@/content/profile";
import { SectionRail } from "./SectionRail";

type ArticleColumnsProps = {
  sections: SectionLink[];
  children: ReactNode;
};

/**
 * The reading column with a section rail beside it on wide screens, in the same column as the facts plate
 * above, so the reader can always see where they are and jump on once the contents row has scrolled away.
 * Use one per page, around the whole body, so there is one rail and it never drops out part-way down.
 */
export function ArticleColumns({ sections, children }: ArticleColumnsProps) {
  return (
    <div className="mt-16 lg:grid lg:article-grid lg:gap-16">
      <div className="min-w-0">{children}</div>
      <SectionRail sections={sections} />
    </div>
  );
}
