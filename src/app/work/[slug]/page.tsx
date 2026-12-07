import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleClose } from "@/components/article/ArticleClose";
import { ArticleColumns } from "@/components/article/ArticleColumns";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { MoreWork } from "@/components/article/MoreWork";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { MarkerList } from "@/components/ui/CableMarker";
import { Link } from "@/components/ui/Link";
import { RatingPlate } from "@/components/ui/RatingPlate";
import { sectionHref } from "@/content/navigation";
import { findProjectPage, projectLinkLabel, projectPath, projectsWithPages } from "@/content/profile";
import { articleJsonLd } from "@/lib/seo/jsonLd";
import { articleMetadata } from "@/lib/seo/metadata";

export function generateStaticParams(): { slug: string }[] {
  return projectsWithPages().map((project) => ({ slug: project.page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findProjectPage(slug);
  if (!project) return {};

  const { seoTitle, metaDescription } = project.page;
  return articleMetadata({ title: seoTitle, description: metaDescription, path: projectPath(slug) });
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = findProjectPage(slug);
  // Cache Components has no dynamicParams: a slug without a page is turned away here instead.
  if (!project) notFound();

  const { page } = project;
  const path = projectPath(slug);

  return (
    <SiteShell skipTo="content">
      <JsonLd
        data={articleJsonLd({
          path,
          headline: page.seoTitle,
          description: page.metaDescription,
          keywords: project.stack,
        })}
      />
      <main id="content" className="overflow-x-clip pt-16">
        <article className="mx-auto max-w-6xl px-5 pb-8 pt-8 sm:px-8 sm:pt-10">
          <ArticleHeader
            trail={[
              { name: "Home", path: "/" },
              { name: "Work", path: sectionHref("work") },
              { name: project.name, path },
            ]}
            title={project.name}
            lede={page.lede}
            intro={
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={project.href} external>
                  {projectLinkLabel(project.href)}
                </Link>
                {project.demo && (
                  <Link href={project.demo} external>
                    Try the demo
                  </Link>
                )}
              </p>
            }
            contents={page.sections}
            plate={<RatingPlate label={`${project.name} facts`} title="At a glance" rows={page.facts} />}
          />

          <ArticleColumns sections={page.sections}>
            <ArticleBody sections={page.sections} />
            <div className="mt-14">
              <MarkerList label={`Technologies in ${project.name}`} items={project.stack} />
            </div>
            <MoreWork currentPath={path} />
          </ArticleColumns>

          <ArticleClose heading="Want to talk about it?" />
        </article>
      </main>
    </SiteShell>
  );
}
