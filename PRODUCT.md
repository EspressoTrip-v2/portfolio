# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruitment agency consultants and hiring managers checking whether Juan Botha fits a Lead or Senior Backend Engineer role (remote, permanent, B2B contract or EOR), usually before putting him forward to a client or booking a call. Their job is to confirm seniority, stack, working terms and evidence quickly, then email Juan or download the CV.

Secondary: engineers who arrive from search or social links to technical topics (event-driven architecture, multi-tenancy, Kafka, Node.js and TypeScript platforms).

## Product Purpose

A personal site at www.juanbotha.com that gets Juan hired: it presents his experience, a platform case study, his principles, stack and projects, and offers a chat assistant that answers questions about him and a CV download. Success is a recruiter or hiring manager emailing him or downloading the CV, and more qualified visitors finding the site through search and shares.

## Positioning

An electrical-trade background applied to software: "know the load, plan for the fault, label every circuit". It is proven by a real event-driven, multi-tenant platform he led (Wyzetalk Next), merged open-source work (PowerSync's sync service, JourneyApps' https-proxy-socket) and his own product (WrenchEase).

## Operating Context

Visitors arrive from LinkedIn, GitHub, agency emails and search, on desktop and phone. Recruiters often scan in under a minute; engineers read case-study detail. The CV is a static PDF at `/Juan-Botha-Lead-Backend-Engineer-CV.pdf`; a private `/cv` route generates tailored CVs.

## Capabilities and Constraints

- Next.js 16 App Router, Tailwind CSS v4, Motion, deployed on Vercel (Hobby plan).
- All copy lives in `src/content/profile.ts`; the chat assistant answers only from `src/content/about-me.md`.
- Never use the word "electrician"; say "the electrical trade" or "an electrical background".
- Copy comes only from `about-me.md` and `profile.ts`. No invented metrics, clients or testimonials.
- Wyzetalk's code is private: describe the architecture, never show proprietary code.

## Brand Commitments

Name: Juan Botha. Voice: first person, plain and direct, with the electrical trade as the recurring metaphor. Portrait: `public/juan.jpg`.

## Evidence on Hand

- Career, highlights and metrics: `src/content/profile.ts`.
- Long-form detail (roles, deep dives, projects, FAQ): `src/content/about-me.md`.
- Case study data (services, flows, metrics): `caseStudy` in `profile.ts`.
- No testimonials, client logos or press exist; never fabricate them.

## Product Principles

1. Prove, don't claim: every statement points at real work.
2. Answer the recruiter's questions first: role, stack, terms, availability, contact.
3. Depth is available for engineers without slowing the recruiter down.
4. The site's own craft is evidence of his.

## Accessibility & Inclusion

WCAG AA, full keyboard use, and reduced-motion support, as the current site has.
