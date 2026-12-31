# buidaotac1337.github.io

Personal portfolio built with [Astro](https://astro.build) and Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions. All content is currently dummy data.

## Commands

| Command           | Action                                                   |
| ----------------- | -------------------------------------------------------- |
| `npm install`     | Install dependencies (Node 26, see `.nvmrc`)             |
| `npm run dev`     | Dev server at `http://localhost:4321`                    |
| `npm run build`   | Build the static site into `./dist/`                     |
| `npm run preview` | Serve the built site locally                             |
| `npm run check`   | Type-check `.astro`/`.ts` files and content schemas      |
| `npm run format`  | Format everything with Prettier (sorts Tailwind classes) |
| `npm run verify`  | Format check + type check + build: what CI runs          |

## Structure

```
src/
  config/          site.ts (identity, contact, SEO), nav.ts (menu, "Who am I" tabs)
  content/         Markdown data only: projects/, publications/, notes/, about/
  content.config.ts  collection definitions
  schemas/         Zod schema per collection
  lib/
    content/       queries per collection (getProjects, getNotes, getTags, getAbout…)
    status.ts      project status → colour classes
    format.ts      formatDate, pad2
  components/
    ui/            primitives: Button, Chip, Badge, TextLink, Label, Rule, Breadcrumb, SectionFrame, Frame, Cells, PageHeader
    layout/        Header, Footer, Seo
    home/          Hero and one component per home-page section
    projects/      ProjectCard, ProjectGrid, ProjectFacts, StatusDot
    publications/  PublicationItem
    notes/         NoteList, TagList, TableOfContents, SeriesNav
    about/         FactList, Timeline, AboutTabs, SkillGroups, RankedList, PcParts, GroupedList
  layouts/         BaseLayout (every page), ArticleLayout (detail pages), AboutLayout ("Who am I" tabs)
  pages/           routes: fetch data, compose components, little markup
  styles/          global.css (entry) → tokens.css, base.css, prose.css
```

Imports use the `@/` alias for `src/`, e.g. `import Chip from '@/components/ui/Chip.astro'`.

## Common changes

| I want to…                           | Edit                                                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Edit the "Who am I" page             | `src/content/about/index.md` (facts, current interests, experience, education, skills, hobbies, food, PCs in use, collection, laptops, software, hardware in frontmatter; bio in the body) |
| Change name, intro, contact          | `src/config/site.ts`                                                                                                                                                                       |
| Add a project / paper / note         | New `.md` file in `src/content/<collection>/`                                                                                                                                              |
| Add a field to projects              | `src/schemas/project.ts`, then use it in `components/projects/`                                                                                                                            |
| Add, remove or reorder home sections | `sections` array in `src/pages/index.astro`                                                                                                                                                |
| Add a menu item                      | `src/config/nav.ts`                                                                                                                                                                        |
| Change a colour or font              | `src/styles/tokens.css`                                                                                                                                                                    |
| Add a new collection                 | schema in `src/schemas/`, register in `src/content.config.ts`, queries in `src/lib/content/`, components in `src/components/<name>/`, routes in `src/pages/<name>/`                        |

Projects take `status: shipped | in-progress | research`, which sets the 4px colour bar. `private: true` hides the source link.

### Notes

Notes live in `src/content/notes/*.md` (or `.mdx`) and are served at `/notes/<file-name>/`. Frontmatter:

| Field            | Required | Meaning                                                                    |
| ---------------- | -------- | -------------------------------------------------------------------------- |
| `title`          | yes      | Title                                                                      |
| `description`    | yes      | One-line summary, used as the lead and in lists, SEO and RSS               |
| `date`           | yes      | Publication date, `YYYY-MM-DD`                                             |
| `updated`        | no       | Last meaningful revision                                                   |
| `tags`           | no       | kebab-case, e.g. `[web-security, sql]`; each tag gets `/notes/tags/<tag>/` |
| `lang`           | no       | `en` (default) or `vi`; sets the page's `lang` and the EN/VI badge         |
| `translationKey` | no       | Same value on two notes = translations of each other, linked both ways     |
| `series`         | no       | `{ name: My series, part: 1 }`; parts are listed in the sidebar            |
| `draft`          | no       | `true` = visible in `npm run dev` only                                     |

Headings (`##`, `###`) become the "On this page" table of contents. Reading time is computed. The Notes menu item and the home-page section appear once one note is published. RSS: `/notes/rss.xml`.

## Theme rules

- Light theme only. Square corners.
- One kind of line: 1px ink. Frames (`SectionFrame`, `Frame`) hold content that sits flush with them; grids use `Cells`, lists use `divide-y divide-ink`. No faint grey rules, no coloured side bars, no filled panels (grey is only for hover and inline code).
- Inside a frame, side padding is always `px-cell`, so text lines up with the title.
- One accent colour (blue): the monogram, the thesis line and links (`TextLink`).
- Status colours (green, ochre, purple) appear only as the small square next to the status label, never as text or fills. One exception: the `primary` (green) and `secondary` (orange) hardware tags on the About page.
- No raw hex values or one-off colours in components: use the tokens.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm run verify` (format, types, schemas, build), then `actions/deploy-pages`. A failing check stops the deploy.
