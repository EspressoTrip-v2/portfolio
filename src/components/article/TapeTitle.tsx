import { Fragment } from "react";
import { Tape } from "@/components/ui/Tape";

/** Splits a title into tape strips: at spaces, and after a hyphen so "powersync-service" fits a phone. */
function tapeWords(title: string): string[] {
  return title
    .trim()
    .split(/\s+|(?<=-)/)
    .filter((strip) => strip !== "");
}

/**
 * A page title as strips of label tape, one per word, like the home page's name. Separate strips keep a long
 * title from becoming one wide block, and never break inside a word. They sit side by side on wide screens.
 */
export function TapeTitle({ title }: { title: string }) {
  const strips = tapeWords(title);

  return (
    <h1 aria-label={title} className="mt-6 text-page-title">
      {strips.map((word, index) => {
        // A space between words keeps the raw text readable ("Wyzetalk Next") and gives the gap on wide screens.
        // A strip that ends in a hyphen is half of one word, so the next strip follows it with no space.
        const startsNewWord = index > 0 && !strips[index - 1].endsWith("-");
        const continuesWord = index > 0 && !startsNewWord;
        return (
          <Fragment key={`${index}-${word}`}>
            {startsNewWord && " "}
            <Tape
              slap
              tilt={index % 2 === 0 ? -1.6 : 0.9}
              delay={index * 0.18}
              className={`mt-[0.12em] block w-fit first:mt-0 sm:max-lg:even:ml-[0.3em] lg:mt-0 lg:inline-block ${
                continuesWord ? "lg:ml-[0.3em]" : ""
              }`}
            >
              {word}
            </Tape>
          </Fragment>
        );
      })}
    </h1>
  );
}
