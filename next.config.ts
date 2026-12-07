import type { NextConfig } from "next";
import { caseStudyPath } from "./src/content/profile";
import { CV_PDF_PATH } from "./src/lib/cv/file";

const shareImageFonts = "./node_modules/@fontsource/archivo/files/archivo-latin-{500,800}-normal.woff";

/** Every route that renders a share card, so each one gets the Archivo fonts traced in. */
const shareImageRoutes = ["", caseStudyPath, "/work/[slug]"].flatMap((page) => [
  `${page}/opengraph-image`,
  `${page}/twitter-image`,
]);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // Don't let `next dev` write an AGENTS.md into the repo.
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
    // Turbopack's persistent cache served the previous globals.css after the theme changed:
    // Vercel restores .next/cache between deploys and the Tailwind loader output came back stale.
    turbopackFileSystemCacheForBuild: false,
    turbopackFileSystemCacheForDev: false,
  },
  // Hide the dev-only Next.js badge; it sat on top of the page in the bottom-left corner.
  devIndicators: false,
  // Routes that read files from disk at runtime: the chat route reads the knowledge document,
  // the social images read their Archivo fonts, and the standard CV reads its fonts and photo.
  outputFileTracingIncludes: {
    "/api/chat": ["./src/content/about-me.md"],
    ...Object.fromEntries(shareImageRoutes.map((route) => [route, [shareImageFonts]])),
    [CV_PDF_PATH]: ["./public/fonts/cv/*.woff", "./public/juan.jpg"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
