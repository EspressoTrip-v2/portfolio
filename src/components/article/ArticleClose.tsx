import NextLink from "next/link";
import { PushButton } from "@/components/ui/PushButton";
import { Tape } from "@/components/ui/Tape";
import { profile } from "@/content/profile";
import { CV_FILE_NAME, CV_PDF_PATH } from "@/lib/cv/file";

/** The end of a long read: one red button to email Juan, the CV beside it, and a way back home. */
export function ArticleClose({ heading }: { heading: string }) {
  const { email } = profile.links;

  return (
    <section aria-labelledby="close-title" className="mt-20 border-t-2 border-steel-dark pt-14">
      <Tape as="h2" id="close-title" tilt={-1.2} className="text-h2">
        {heading}
      </Tape>
      <p className="mt-5 max-w-[52ch] text-lede font-medium text-pretty">
        Email is the fastest way to reach me, and {profile.terms.response}.
      </p>
      <div data-keep-clear className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
        <PushButton href={email.href}>Email Juan</PushButton>
        <PushButton href={CV_PDF_PATH} download={CV_FILE_NAME} tone="dark">
          Download CV (PDF)
        </PushButton>
      </div>
      <p className="mt-12 pb-24 text-small text-ink-3">
        <NextLink
          href="/"
          className="font-semibold text-ink underline decoration-ink-3 decoration-2 underline-offset-4 hover:decoration-red"
        >
          Back to the home page
        </NextLink>
      </p>
    </section>
  );
}
