import NextLink from "next/link";
import { writeUps } from "@/content/profile";

/** Links to the site's other long reads, so a reader who arrived from search has a next page to go to. */
export function MoreWork({ currentPath }: { currentPath: string }) {
  const others = writeUps().filter((writeUp) => writeUp.path !== currentPath);
  if (others.length === 0) return null;

  return (
    <nav aria-labelledby="more-work" className="mt-16">
      <h2 id="more-work" className="text-h3 font-extrabold font-stretch-[85%]">
        More work
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {others.map((writeUp) => (
          <li key={writeUp.path}>
            <NextLink
              href={writeUp.path}
              className="cable-marker text-small underline-offset-2 transition-transform hover:-translate-y-0.5 hover:underline"
            >
              {writeUp.name}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
