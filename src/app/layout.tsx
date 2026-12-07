import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Archivo } from "next/font/google";
import { isIndexable, pageColour, siteUrl, siteVerification } from "@/config/site";
import { profile } from "@/content/profile";
import { sharedOpenGraph } from "@/lib/seo/metadata";
import "./globals.css";

// One variable family. The width axis does the work: expanded for label tape,
// condensed for data, normal for reading.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

/** Names the core stack, so searches for a Node.js or TypeScript lead can match. Kept under 60 characters for Google. */
const homeTitle = `${profile.name} — ${profile.title} · Node.js & TypeScript`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: isIndexable ? undefined : { index: false, follow: false },
  title: { default: homeTitle, template: `%s · ${profile.name}` },
  description: profile.metaDescription,
  verification: siteVerification(),
  openGraph: {
    ...sharedOpenGraph,
    title: homeTitle,
    description: profile.metaDescription,
    type: "profile",
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: pageColour,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip text-body">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
