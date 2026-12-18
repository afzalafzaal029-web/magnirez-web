# Magnirez Web — Official Showcase & Download Website

Official portfolio case-study and download website for **Magnirez**, a native C++20 / FFmpeg video upscaling CLI for Windows x64. Built with **Next.js 16.5.0 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

- **Live Website:** [https://magnirez.vercel.app](https://magnirez.vercel.app)
- **Native Tool Repo:** [afzalafzaal029-web/magnirez](https://github.com/afzalafzaal029-web/magnirez)
- **Releases & Downloads:** [afzalafzaal029-web/magnirez/releases](https://github.com/afzalafzaal029-web/magnirez/releases)
- **Author:** Afzaal Chandio — [portfolioafzaal.vercel.app](https://portfolioafzaal.vercel.app)
- **Current Tool Release:** `v1.1.0`

---

## About This Repository

This repository contains **only the Next.js/TypeScript showcase website** for Magnirez. The native C++20 source code, build configuration, technical dossier, and binary releases live in the separate [`magnirez`](https://github.com/afzalafzaal029-web/magnirez) repository.

The website presents:
- Engineering overview, architecture flow, and module inventory
- Interactive CLI tabs with copyable commands and realistic measured output
- Benchmark summaries and verified release hashes
- Honest limitations and scope disclosures
- Dedicated `/download` page with extraction steps, checksum verification, and FAQ

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5.0 (App Router, Server Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Animation | Framer Motion + CSS transitions |
| Icons | Lucide React + inline SVG |
| SEO | Metadata API, OpenGraph, Twitter cards, sitemap.ts, robots.ts, JSON-LD (`SoftwareApplication`) |
| Deployment | Vercel |

---

## Project Structure

```text
app/
├── page.tsx               # Main showcase page (Server Component)
├── layout.tsx             # Root metadata, fonts, theme script, Navbar/Footer
├── globals.css            # Tailwind + design tokens
├── icon.svg               # Custom Magnirez favicon
├── robots.ts              # robots.txt generator
├── sitemap.ts             # sitemap.xml generator
├── not-found.tsx          # Custom 404
└── download/
    ├── layout.tsx         # Download page metadata
    └── page.tsx           # Download, extract/run, verify checksum, FAQ

components/
├── hero.tsx
├── navbar.tsx / nav-links.tsx / mobile-nav.tsx
├── architecture-section.tsx / architecture-flow.tsx
├── cli-section.tsx / cli-terminal.tsx / cli-reference.tsx
├── benchmarks-section.tsx
├── verification-section.tsx
├── limitations-section.tsx
├── structured-data.tsx
├── theme-toggle.tsx
├── footer.tsx / brand.tsx
└── ui/                    # copy-button, command-block, hash-display, section, etc.

lib/
├── site-config.ts         # Central repo, release, download, SHA-256 configuration
├── content.ts             # Normalized dossier content data
└── utils.ts

docs/
└── PROJECT_DOSSIER.md     # Code-verified technical dossier reference
```

---

## Configuration (`lib/site-config.ts`)

All external links and release metadata are centralized in `lib/site-config.ts`:

```ts
siteUrl: "https://magnirez.vercel.app",
portfolioUrl: "https://portfolioafzaal.vercel.app",
downloadUrl:
  "https://github.com/afzalafzaal029-web/magnirez/releases/download/v1.1.0/magnirez_win64.7z",
repoUrl: "https://github.com/afzalafzaal029-web/magnirez",
releasesUrl: "https://github.com/afzalafzaal029-web/magnirez/releases",
```

> No `.exe`, `.dll`, or `.7z` binaries are committed to this repository. Downloads are served directly from GitHub Releases in the `magnirez` repo.

---

## Local Development

**Requirements:** Node.js 20+ and `pnpm`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

---

## Deployment (Vercel)

1. Import `afzalafzaal029-web/magnirez-web` on Vercel.
2. Framework preset: **Next.js**.
3. Build command: `pnpm build`.
4. After deployment, ensure `siteUrl` in `lib/site-config.ts` matches the exact production origin.

---

## Release Verification Hashes (v1.1.0)

| Artifact | SHA-256 |
| --- | --- |
| `magnirez_win64.7z` | `DDEDCE16C01E6650638CA30706CF84DA2583D7AE7CBF900E0B2BB95D2431DA3E` |
| `video_upscaler.exe` (inside archive) | `09829977C6E2C9A34A35B542052D549551337F6F94748D020A56F6AFD1D5D948` |

---

## SEO & Accessibility

- Server Components for main pages; minimal isolated `"use client"` leaves (theme toggle, copy buttons, tabs, scroll-spy, mobile menu).
- Canonical URLs, OpenGraph, Twitter cards, escaped `SoftwareApplication` JSON-LD.
- Responsive from 320px to 1440px+, keyboard-accessible tabs/menus, skip link, `prefers-reduced-motion` support, visible focus rings.

---

## License

Website code © 2026 Afzaal Chandio. Native tool and bundled FFmpeg libraries are subject to their respective licenses in the [`magnirez`](https://github.com/afzalafzaal029-web/magnirez) repository.