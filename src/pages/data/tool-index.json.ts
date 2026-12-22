// Small search index, loaded on demand by src/scripts/tool-index.ts so it is not repeated inside every page.
import { tools, categoryOf } from '../../data/tools';

export const GET = () =>
  new Response(
    JSON.stringify(
      tools.map((t) => ({
        status: t.status,
        slug: t.slug,
        name: t.name,
        description: t.description,
        category: t.category,
        categoryName: categoryOf(t.category).name,
        popular: t.popular || undefined,
      })),
    ),
    { headers: { 'Content-Type': 'application/json' } },
  );
