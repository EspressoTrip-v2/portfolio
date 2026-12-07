import NextLink from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo/jsonLd";

/** Where the page sits on the site, for readers and, through BreadcrumbList data, for search results. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const lastIndex = trail.length - 1;

  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small font-semibold text-ink-2">
        {trail.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-2.5">
            {index === lastIndex ? (
              <span aria-current="page" className="text-ink">
                {crumb.name}
              </span>
            ) : (
              <>
                <NextLink
                  href={crumb.path}
                  className="underline decoration-ink-3 decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-red"
                >
                  {crumb.name}
                </NextLink>
                <span aria-hidden>/</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
