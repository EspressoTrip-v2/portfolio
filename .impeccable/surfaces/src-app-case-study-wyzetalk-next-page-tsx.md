---
version: 1
slug: "src-app-case-study-wyzetalk-next-page-tsx"
primary_target: "src/app/case-study/wyzetalk-next/page.tsx"
related_targets: ["src/app/work/[slug]/page.tsx"]
---

# Surface: case study and project pages

Scope: `/case-study/wyzetalk-next` and `/work/<project>`. Mode: Read. Code-led (no image generation).
Audience: recruiters and hiring managers confirming depth; engineers from search reading the detail. Action: read, then email Juan or download the CV.
Content: only from `src/content/about-me.md` and `src/content/profile.ts`; Juan reviews drafted copy before it goes live. Wyzetalk code stays private.
Must stay untouched: the home page's sections and behaviour, the Tripped world (globals.css tokens and utilities).

## Direction contract

THESIS: A calm long read whose one figure is the platform itself: the service map board sits right under the opening, instead of the category default of a hero banner and a grid of feature cards.
OWN-WORLD: Galvanised steel ground, black label tape for the title, a riveted rating plate for specifications, yellow cable markers for the contents and stack, one dark screwed board enclosure for the figure, breaker red only as a lamp or mark. Archivo throughout, wide for tape, normal for reading.
STORY: The reader learns what was built and Juan's role in the first viewport, can jump to any section, sees the architecture, reads how each hard part works, and ends at a clear email or CV action.
FIRST VIEWPORT: Breadcrumbs (Home / Case study / title) at top left; the tape title at h1 scale; the lede (max 34ch) at left with the role line below it; the spec plate in a 380px right column; an "On this page" row of cable-marker links; the full-width service map board starting above the fold. Primary action (email for a walkthrough) closes the page; the nav's CV button stays.
FORM: Long read with a board figure, position 4 on my ordered list, seed:779648209fc7505b
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
