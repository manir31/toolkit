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
5. `src/styles/tokens.css` holds every colour, font, space, radius and shadow (the Lavender Cloud soft design system). Change a token to restyle the whole site. A dark theme can later be added by redefining the same tokens.
6. `src/styles/global.css` holds the shared component styles, all built from those tokens.
7. `src/components/` has the reusable pieces: Icon (Lucide), ToolCard, Sidebar, SearchBox, Breadcrumb, FavButton.
8. `src/scripts/` has the small browser scripts: menu, search, favourites and recent tools (saved only in the visitor's browser), and helpers shared by tools (copy, download, status messages).

Fonts (Plus Jakarta Sans, Inter, IBM Plex Mono) are installed as packages and served from the site itself, so no request goes to Google.

A tool appears on the site only when its status in `tools.ts` is `ready`.

## Hosting

Plan: Cloudflare Pages (free plan). Build command `npm run build`, output folder `dist`.
