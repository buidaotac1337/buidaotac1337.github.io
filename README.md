# buidaotac1337.github.io

Personal portfolio built with [Astro](https://astro.build) and Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `http://localhost:4321`   |
| `npm run build`   | Build the static site into `./dist/`    |
| `npm run preview` | Serve the built site locally            |

## Editing content

| What                       | Where                                   |
| -------------------------- | --------------------------------------- |
| Name, role, intro, contact | `src/site.ts`                           |
| Projects                   | `src/content/projects/*.md`             |
| Publications               | `src/content/publications/*.md`         |
| Posts                      | `src/content/writing/*.md` (or `.mdx`)  |
| Theme tokens               | `src/styles/global.css` (`@theme`)      |

Search for `TODO` to find every placeholder.

Projects take `status: shipped | in-progress | research`, which sets the 4px colour bar. Set `private: true` for private repositories: the write-up is shown, the source link is not. Posts with `draft: true` appear in `npm run dev` only.

## Theme rules

- Square corners, 1px ink frames, grey panels.
- One accent colour (blue): the monogram, the thesis line and links.
- Status colours (green, ochre, purple) appear only as 4px bars and legend squares.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds with `withastro/action` and publishes with `actions/deploy-pages`. In the repository settings, Pages → Source must be set to **GitHub Actions**.
