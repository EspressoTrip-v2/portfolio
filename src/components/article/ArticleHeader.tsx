import type { ReactNode } from "react";
import type { SectionLink } from "@/content/profile";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/seo/jsonLd";
import { OnThisPage } from "./OnThisPage";
import { TapeTitle } from "./TapeTitle";

type ArticleHeaderProps = {
  trail: Crumb[];
  title: string;
  lede: string;
  /** What sits under the lede, such as Juan's role or the project's links. */
  intro: ReactNode;
  contents: SectionLink[];
  /** The rating plate in the right-hand column. */
  plate: ReactNode;
};

/** The opening of a long read: breadcrumbs, the tape title, the lede and contents, and a facts plate beside them. */
export function ArticleHeader({ trail, title, lede, intro, contents, plate }: ArticleHeaderProps) {
  return (
    <header>
      <Breadcrumbs trail={trail} />
      <TapeTitle title={title} />
      <div className="mt-10 grid gap-10 lg:article-grid lg:gap-16">
        <div>
          <p className="max-w-[34ch] text-lede font-medium text-ink-2 text-pretty">{lede}</p>
          {intro}
          <OnThisPage sections={contents} />
        </div>
        {plate}
      </div>
    </header>
  );
}
