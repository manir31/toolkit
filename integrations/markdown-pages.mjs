// After the build, writes a Markdown copy of every page next to its HTML (index.md).
// functions/_middleware.js serves it to visitors that ask for text/markdown (AI agents).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';

const SITE = 'https://pebblebox.site';

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '_astro') continue;
      yield* walk(full);
    } else if (entry.name === 'index.html') yield full;
  }
}

function makeConverter() {
  const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '*', codeBlockStyle: 'fenced' });
  td.remove(['script', 'style', 'noscript', 'template', 'svg', 'button', 'input', 'select', 'textarea', 'canvas', 'iframe', 'video', 'audio']);
  return td;
}

export function toMarkdown(html, td, urlPath) {
  const root = parse(html);
  const main = root.querySelector('main');
  if (!main) return null;
  for (const el of main.querySelectorAll('[hidden], .sr-only, .article-tool .workspace, nav.breadcrumb, .support-popup, dialog')) el.remove();
  const title = (root.querySelector('title')?.text || '').trim();
  const description = root.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute('href') || `${SITE}${urlPath}`;
  let body = td.turndown(main.innerHTML);
  body = body.replace(/\]\((\/[^)\s]*)\)/g, `](${SITE}$1)`).replace(/\n{3,}/g, '\n\n').trim();
  const head = [`<!-- ${title} -->`, description ? `> ${description}` : '', `Source: ${canonical}`].filter(Boolean).join('\n\n');
  return `${head}\n\n${body}\n`;
}

export default function markdownPages() {
  return {
    name: 'markdown-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const td = makeConverter();
        let count = 0;
        for await (const file of walk(outDir)) {
          const rel = path.relative(outDir, path.dirname(file));
          const urlPath = rel ? `/${rel.split(path.sep).join('/')}/` : '/';
          const md = toMarkdown(await readFile(file, 'utf8'), td, urlPath);
          if (!md) continue;
          await writeFile(path.join(path.dirname(file), 'index.md'), md);
          count++;
        }
        logger.info(`wrote ${count} Markdown pages`);
      },
    },
  };
}
