# Toolkit (working name)

Free online tools that run entirely in the visitor's browser. No sign up, no uploads.

## Run it

```
npm install
npm run dev       # local site at http://localhost:4321
npm run build     # static site in dist/
```

## How it is organized

1. `src/data/tools.ts` is the list of every category and tool. Add a row to add a tool.
2. `src/tools/<slug>.astro` is the tool itself (its form and its script).
3. `src/pages/tools/[slug].astro` is the shared page every tool uses (title, breadcrumbs, related tools).
4. `src/pages/[category]/index.astro` builds the category pages.
5. `src/styles/global.css` holds the colors and shared styles. Change the tokens at the top to restyle the site.

A tool appears on the site only when its status in `tools.ts` is `ready`.

## Hosting

Plan: Cloudflare Pages (free plan). Build command `npm run build`, output folder `dist`.
