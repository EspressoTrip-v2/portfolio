import type { ReactNode } from "react";

type ReadingSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/** One section of a long read: an anchor the contents can jump to and a plain heading. */
export function ReadingSection({ id, title, children }: ReadingSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 scroll-mt-24 first:mt-0">
      <h2 id={`${id}-title`} className="text-h2 font-extrabold font-stretch-[85%] text-balance">
        {title}
      </h2>
      {children}
    </section>
  );
}
