// Drawings for the tool cards that the browser builds itself (Recently used, Favourites, Try these next).
import { artIcons } from '../../data/art-icons';
import { readyTools } from '../../data/tools';

export const GET = () => {
  const icons: Record<string, string> = {};
  const same: Record<string, string> = {};
  for (const t of readyTools) {
    if (artIcons[t.slug]) icons[t.slug] = artIcons[t.slug];
    else if (t.variantOf) same[t.slug] = t.variantOf;
  }
  return new Response(JSON.stringify({ icons, same }), { headers: { 'Content-Type': 'application/json' } });
};
