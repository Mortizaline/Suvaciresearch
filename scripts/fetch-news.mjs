// Fetches the latest items from each news source in src/data/site.json and
// writes them to src/data/world-news.json. Runs daily in GitHub Actions
// before the site is built; a failing source keeps its previous items.
import { readFile, writeFile } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';

const site = JSON.parse(await readFile(new URL('../src/data/site.json', import.meta.url)));
const outFile = new URL('../src/data/world-news.json', import.meta.url);
let previous = {};
try { previous = JSON.parse(await readFile(outFile)).sources ?? {}; } catch {}

const parser = new XMLParser({ ignoreAttributes: false });
const text = (v) => (typeof v === 'object' && v !== null ? v['#text'] ?? '' : v ?? '').toString().trim();
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&#8217;/g, '’').replace(/&amp;/g, '&').replace(/&#8211;/g, '–').trim();

const sources = {};
for (const src of site.newsSources) {
  try {
    const res = await fetch(src.url, { headers: { 'user-agent': 'suvaciresearch.com news bot' }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = parser.parse(await res.text());
    const items = [xml?.rss?.channel?.item ?? xml?.feed?.entry ?? []].flat();
    sources[src.id] = items.slice(0, 5).map((it) => ({
      title: strip(text(it.title)),
      link: typeof it.link === 'object' ? it.link['@_href'] ?? text(it.link) : text(it.link),
      date: new Date(text(it.pubDate) || text(it.updated) || text(it.published) || Date.now()).toISOString(),
    })).filter((i) => i.title && i.link);
    console.log(`${src.id}: ${sources[src.id].length} items`);
  } catch (e) {
    console.warn(`${src.id}: failed (${e.message}), keeping previous items`);
    sources[src.id] = previous[src.id] ?? [];
  }
}
await writeFile(outFile, JSON.stringify({ updated: new Date().toISOString(), sources }, null, 1));
