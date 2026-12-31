## Project conventions

Read `README.md` first: it maps every kind of change to the file that owns it.

- Content lives only in `src/content/` and `src/config/`. Never hard-code personal data in components.
- Keep all content dummy unless the owner provides real data. Do not pull data from their GitHub account or files into the site.
- Pages fetch data through `src/lib/content/` and compose components; keep markup in components.
- Put a component in the folder of its domain (`projects/`, `notes/`…); only domain-free pieces go in `ui/`.
- Colours and fonts come from `src/styles/tokens.css`. One accent colour (blue) for links, monogram and thesis; status colours only as the small square next to a status label (exception: hardware tags on the About page). One kind of line: 1px ink, content flush in its frame (`SectionFrame`, `Frame`, `Cells`, `px-cell`). Square corners, no shadows, no gradients, light theme only.
- Links use `TextLink`, metadata captions use `Label`, black labels use `Chip`, outlined mono labels use `Badge`.
- Import with the `@/` alias, not `../`.
- Run `npm run verify` before committing; CI runs the same command and blocks the deploy on failure.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
