import { caseStudy, profile } from "@/content/profile";
import { ServiceMap } from "./CaseStudyInteractive";
import { Mail } from "./Icons";
import { Section } from "./Section";
import { MarkerList } from "./ui/CableMarker";
import { Link } from "./ui/Link";
import { RatingPlate } from "./ui/RatingPlate";

export function CaseStudy() {
  return (
    <Section id="case-study" title={caseStudy.name} eyebrow="Case study" tilt={1.2} intro={caseStudy.summary}>
      <p className="-mt-4 mb-10 max-w-[60ch] text-small font-semibold text-ink-2">
        Technical lead and primary backend author, {caseStudy.period.replace(" – ", " to ")}. The code is private;
        I&apos;m happy to walk you through it.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <RatingPlate
            label="Platform specifications"
            title="Specifications"
            rows={caseStudy.metrics.map((m) => ({ label: m.label, value: m.value }))}
          />
        </div>
        <div className="min-w-0 lg:col-span-8">
          <ServiceMap services={caseStudy.services} />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <MarkerList label="Platform stack" items={caseStudy.stack} />
        <p className="flex shrink-0 flex-wrap gap-x-6 gap-y-3">
          {/* The flows, tenancy and failure handling are told in full on the case study's own page. */}
          <Link href={caseStudy.path}>Read the full case study</Link>
          <Link href={profile.links.email.href}>
            <Mail /> Request a walkthrough
          </Link>
        </p>
      </div>
    </Section>
  );
}
