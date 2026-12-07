import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleClose } from "@/components/article/ArticleClose";
import { ArticleColumns } from "@/components/article/ArticleColumns";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { MoreWork } from "@/components/article/MoreWork";
import { ReadingSection } from "@/components/article/ReadingSection";
import { FlowTabs, ServiceMap } from "@/components/CaseStudyInteractive";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { MarkerList } from "@/components/ui/CableMarker";
import { RatingPlate } from "@/components/ui/RatingPlate";
import { sectionHref } from "@/content/navigation";
import { caseStudy } from "@/content/profile";
import { articleJsonLd } from "@/lib/seo/jsonLd";
import { articleMetadata } from "@/lib/seo/metadata";

export const metadata = articleMetadata({
  title: caseStudy.seoTitle,
  description: caseStudy.metaDescription,
  path: caseStudy.path,
});

const flowsSection = { id: "flows", title: "Step through the flows" };

/** The long read in two parts, with the interactive flows between them after the `flowsAfter` section. */
function splitAroundFlows() {
  const { article, flowsAfter } = caseStudy;
  const flowsAfterIndex = article.findIndex((section) => section.id === flowsAfter);
  // Fails the build, rather than quietly moving the flows to the top, if the section is renamed.
  if (flowsAfterIndex === -1) throw new Error(`No case study section "${flowsAfter}" for the flows to follow`);

  const before = article.slice(0, flowsAfterIndex + 1);
  const after = article.slice(flowsAfterIndex + 1);
  return { before, after };
}

export default function WyzetalkNextCaseStudy() {
  const { before, after } = splitAroundFlows();
  const contents = [...before, flowsSection, ...after];
  const specifications = caseStudy.metrics.map((metric) => ({ label: metric.label, value: metric.value }));
  const role = `Technical lead and primary backend author, ${caseStudy.period.replace(" – ", " to ")}.`;

  return (
    <SiteShell skipTo="content">
      <JsonLd
        data={articleJsonLd({
          path: caseStudy.path,
          headline: caseStudy.seoTitle,
          description: caseStudy.metaDescription,
          keywords: caseStudy.stack,
        })}
      />
      <main id="content" className="overflow-x-clip pt-16">
        <article className="mx-auto max-w-6xl px-5 pb-8 pt-8 sm:px-8 sm:pt-10">
          <ArticleHeader
            trail={[
              { name: "Home", path: "/" },
              { name: "Case study", path: sectionHref("case-study") },
              { name: caseStudy.name, path: caseStudy.path },
            ]}
            title={caseStudy.name}
            lede={caseStudy.lede}
            intro={
              <p className="mt-5 max-w-[60ch] text-small font-semibold text-ink-2">
                {role} The code is private; I&apos;m happy to walk you through it.
              </p>
            }
            contents={contents}
            plate={<RatingPlate label="Platform specifications" title="Specifications" rows={specifications} />}
          />

          <figure className="mt-12">
            <ServiceMap services={caseStudy.services} />
            <figcaption className="mt-3 text-small text-ink-3">
              The 14 services by lane. Switch a module on to see what it does.
            </figcaption>
          </figure>

          <ArticleColumns sections={contents}>
            <ArticleBody sections={before} />
            <ReadingSection id={flowsSection.id} title={flowsSection.title}>
              <p className="mb-6 mt-4 max-w-[66ch] text-body">
                Four of the platform&apos;s flows, step by step. Pick one to see which service does what.
              </p>
              <FlowTabs flows={caseStudy.flows} />
            </ReadingSection>
            <ArticleBody sections={after} />
            <div className="mt-14">
              <MarkerList label="Platform stack" items={caseStudy.stack} />
            </div>
            <MoreWork currentPath={caseStudy.path} />
          </ArticleColumns>

          <ArticleClose heading="Want the walkthrough?" />
        </article>
      </main>
    </SiteShell>
  );
}
