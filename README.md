# Suvacı Research Group website

Source of [suvaciresearch.com](https://suvaciresearch.com), the website of the Suvacı Research Group
(powder technology and powder design), Department of Materials Science and Engineering,
Eskişehir Technical University.

Built with [Astro](https://astro.build) as a static site and published with GitHub Pages.
Every push to `main` rebuilds and publishes the site; a daily run refreshes the
"Materials science news & events" section.

## Updating content

All content lives in `src/data/` as JSON files. Edit a file on GitHub (pencil icon), commit,
and the site updates itself in a few minutes.

| What | File |
|---|---|
| Group leader, current students | `src/data/people.json` |
| Alumni, theses, former researchers | `src/data/alumni.json` |
| Research areas and projects | `src/data/research.json` |
| Publications archive and database links | `src/data/publications.json` |
| Courses and lecture notes | `src/data/courses.json` |
| Awards | `src/data/awards.json` |
| Group news | `src/data/news.json` |
| Contact details, menu, news sources | `src/data/site.json` |

Images go in `public/images/` and are referenced as `/images/name.webp`.

## Working locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run news     # refresh world news feeds
npm run build    # production build into dist/
```
