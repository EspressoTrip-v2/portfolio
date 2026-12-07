import type { Metadata } from "next";
import { About } from "@/components/About";
import { CaseStudy } from "@/components/CaseStudy";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Portfolio } from "@/components/Portfolio";
import { Principles } from "@/components/Principles";
import { SiteShell } from "@/components/SiteShell";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { homeJsonLd } from "@/lib/seo/jsonLd";

// Set here rather than in the layout, so other pages don't inherit the home page as their canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <SiteShell skipTo="about">
      <JsonLd data={homeJsonLd()} />
      <main>
        <Hero />
        <About />
        <Timeline />
        <CaseStudy />
        <Principles />
        <Skills />
        <Portfolio />
        <Contact />
      </main>
    </SiteShell>
  );
}
