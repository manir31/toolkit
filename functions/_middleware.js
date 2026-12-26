// Serves a Markdown copy of a page when the request asks for text/markdown (AI agents).
// Browsers keep getting the normal HTML. The Markdown files are made at build time
// (integrations/markdown-pages.mjs), so this adds almost no work per request.

function wantsMarkdown(accept) {
  if (!accept) return false;
  let md = -1;
  let html = -1;
  for (const part of accept.split(',')) {
    const [type, ...params] = part.trim().toLowerCase().split(';');
    const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    const weight = q ? Number(q.slice(2)) : 1;
    if (type === 'text/markdown') md = weight;
    else if (type === 'text/html' || type === 'application/xhtml+xml') html = Math.max(html, weight);
  }
  // Only when Markdown is asked for by name and is preferred at least as much as HTML.
  return md > 0 && md >= html;
}

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  const isRead = request.method === 'GET' || request.method === 'HEAD';
  const last = url.pathname.split('/').pop();

  if (isRead && last === 'index.md') {
    // The Markdown files are for agents, not for search results.
    const orig = await next();
    const res = new Response(orig.body, orig);
    res.headers.set('X-Robots-Tag', 'noindex');
    return res;
  }

  if (isRead && wantsMarkdown(request.headers.get('Accept')) && !last.includes('.')) {
    const base = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    const asset = await env.ASSETS.fetch(new URL(`${base}index.md`, url));
    if (asset.ok) {
      const text = await asset.text();
      const headers = new Headers({
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
        Vary: 'Accept',
        'X-Robots-Tag': 'noindex',
        'X-Markdown-Tokens': String(Math.ceil(text.length / 4)),
      });
      return new Response(request.method === 'HEAD' ? null : text, { status: 200, headers });
    }
  }

  const res = await next();
  // Tell caches the answer depends on the Accept header.
  if (res.headers.get('Content-Type')?.includes('text/html')) {
    const out = new Response(res.body, res);
    out.headers.append('Vary', 'Accept');
    return out;
  }
  return res;
}
