# dao chau · personal site

> backstage, keeping things running.

[daochau.com](https://daochau.com), a small e-reader-flavored personal site, black ink on paper.
Built with Astro and plain CSS; no utility framework, and only small inline
client-side JS (theme toggle, shortcuts, filters, reading progress, screensaver, a few easter eggs).

Small on purpose, much like the rest of my life.

## $ ls /pages

- `/`: echo (featured projects), how I work, latest notes, desk, recharge, shelf
- `/til`: things I learned, one markdown file at a time
- `/uses`: the hardware & software I keep around
- `/reading`: currently reading + recently finished, pulled live from goodreads at build time (shelf grid widgets), with their book covers in grayscale
- `/404`: banana not found, the header goggle keeps looking

## $ cat stack

- [Astro](https://astro.build): static site generator
- Theme `dao`: black ink on paper, e-reader style; large light italic headings with a faint offset shade (`src/components/Heading.astro`)
- CSS custom properties: one stylesheet, light/dark theming, inlined into each page so nothing blocks render
- Literata + Inter + JetBrains Mono: self-hosted via Fontsource; Literata (latin + Vietnamese) and Inter latin preloaded with `font-display: swap`; metric-matched Georgia/Arial (Noto Serif/Roboto on Android, Liberation Sans on Linux) fallbacks keep the swap from reflowing text much (CLS well under 0.1)
- `@astrojs/sitemap`, static `robots.txt`, hand-written meta tags: SEO plumbing
- Google Analytics: plain `gtag.js` snippet, loaded at idle after page load
- `pnpm run budget`: per-page weight check (runs in CI after the build)
- GitHub Pages: every push to `master` type-checks and deploys itself

## $ dao --help

| Command            | Action                                     |
| :----------------- | :----------------------------------------- |
| `pnpm install`     | Install dependencies                       |
| `pnpm run dev`     | Start local dev server at `localhost:4321` |
| `pnpm run build`   | Build to `./dist/`                         |
| `pnpm run preview` | Preview the production build locally       |
| `pnpm run check`   | Run Astro type check                       |

## $ vim content

| What                   | Where                                      |
| :--------------------- | :----------------------------------------- |
| Page copy              | `src/pages/index.astro`, `uses.astro`      |
| TIL posts              | `src/content/til/*.md` (title, date, tags) |
| Featured projects      | `src/data/projects.ts`                     |
| Uses list              | `src/data/uses.ts`                         |
| Mail link templates    | `src/data/mail.ts`                         |
| Site config / URL      | `src/data/config.ts`                       |
| Styles & CSS variables | `src/styles/main.css`                      |
| Meta tags, fonts, GA   | `src/components/seo/SEOTags.astro`         |
| Goodreads fetching     | `src/utils/goodreads.ts`                   |
| Favicon (goggle mark)  | `public/favicon.svg`                       |
| Goodreads user id      | `.env` (`GOODREADS_USER_ID`, gitignored)   |

New TIL post: drop a markdown file in `src/content/til/` with `title`,
`date`, and optional `tags` frontmatter (schema in `src/content.config.ts`).
Or edit TIL posts from anywhere, phone included, via
[app.pagescms.org](https://app.pagescms.org) (config in `.pages.yml`).

`/reading` needs `GOODREADS_USER_ID` set (copy `.env.example` to `.env`
locally; set the same as a repo secret for the deploy workflow). The id
stays out of source since the repo is public.

---

`dao@chau:~$ cat mantra` → */You become what you feed your mind./*
