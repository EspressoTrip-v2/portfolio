import type { ReactNode } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { CommandPalette } from "@/components/CommandPalette";
import { Nav } from "@/components/Nav";

type SiteShellProps = {
  /** Id of the element the "Skip to content" link jumps to. */
  skipTo: string;
  children: ReactNode;
};

/** The frame every page shares: skip link, fixed nav, command palette and the chat assistant. */
export function SiteShell({ skipTo, children }: SiteShellProps) {
  return (
    <>
      <a
        href={`#${skipTo}`}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-red focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <CommandPalette />
      {children}
      {/* After the main content, so keyboard users reach the page's own links before the chat launcher. */}
      <ChatWidget />
    </>
  );
}
