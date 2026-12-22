// The list of all tools for search and for the card lists. Loaded once per page, only when something needs it.
export type IndexTool = {
  slug: string;
  name: string;
  description: string;
  category: string;
  categoryName: string;
  status: 'ready' | 'planned';
  popular?: boolean;
};
type Icons = { icons: Record<string, string>; same: Record<string, string> };

function once<T>(url: string): () => Promise<T> {
  let job: Promise<T> | null = null;
  return () =>
    (job ??= fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Could not load ${url}`);
        return r.json() as Promise<T>;
      })
      .catch((e) => {
        job = null; // Try again next time, for example after the connection returns.
        throw e;
      }));
}

export const loadToolIndex = once<IndexTool[]>('/data/tool-index.json');
export const loadToolIcons = once<Icons>('/data/tool-icons.json');
