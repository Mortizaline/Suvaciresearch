// Preview builds only: GitHub Pages serves a project site under /<repo>/,
// so root-relative links in the built HTML get that prefix. Once the custom
// domain is set (public/CNAME exists) this step is skipped.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.argv[2] || '').replace(/\/$/, '');
if (!base) throw new Error('usage: node scripts/rebase.mjs /repo-name');

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(html|css|js)$/.test(e.name)) yield p;
  }
}
for await (const f of files('dist')) {
  const s = await readFile(f, 'utf8');
  const out = s
    .replace(/(href|src|content|action)="\/(?!\/)/g, `$1="${base}/`)
    .replace(/url\((['"]?)\/(?!\/)/g, `url($1${base}/`)
    .replace(/(http-equiv="refresh" content="\d+;url=)\/(?!\/)/g, `$1${base}/`);
  if (out !== s) await writeFile(f, out);
}
console.log(`Rebased links under ${base}/`);
