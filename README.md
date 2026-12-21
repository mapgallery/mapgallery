# mapgallery.eu

The MapGallery website, built with [Astro](https://astro.build). It was migrated from Publii in December 2026.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
```

## Where things live

| What | Where |
| --- | --- |
| Customer stories / news | `src/content/posts/<slug>/index.md`, with that post's images in the same folder |
| Pages (incl. nested ones) | `src/content/pages/<url path>/index.md`, with that page's images in the same folder. The folder is the URL: `pages/webgis/overstappen/index.md` → `/webgis/overstappen/` (no `path:` in the frontmatter) |
| Homepage copy, sectors, FAQ | `src/data/home.json` |
| FAQ on a page | A `:::faq` block in the page's Markdown, where it should appear: each `### Vraag?` heading is a question, the text below it the answer (see `src/lib/markdown-blocks.ts`) |
| Supported protocols and formats | `src/data/protocols.json` (shown on /alle-data-op-een-plek/; restart `npm run dev` after editing) |
| Client logos (optional `href` to a customer story) | `src/data/clients.json` |
| Menus | `src/data/menus.json` |
| Contact form (creates tickets in Zammad) | `src/components/ContactForm.astro`; the Zammad address is `SITE.zammadUrl` in `src/lib/site.ts`. A honeypot field in the component drops bot submits silently (the bot still sees the thank-you); a submit within `MIN_FILL_MS` of first focus asks to click again. Zammad's honeypot and ALTCHA only help against bots that post to its API directly; they, the rate limits, the ticket group and the confirmation e-mail are set in Zammad's admin, not here. Link with `/contact/?onderwerp=demo` (or `vraag`, `support`) to preselect a topic |
| Images used in content | Next to the `index.md` that uses them, referenced as `./name.png` (Astro optimises these) |
| Video and animated WebP for a page | `public/media/<url path>/` (served as-is, so they can't sit next to the Markdown) |
| Site-wide images (logos, homepage screenshots) | `src/assets/site/` |
| Client logos in the logo strip | `public/media/clients/<client>.png` |
| Other files served as-is (favicon, llms.txt, CNAME…) | `public/` |
| Styles | `src/styles/global.css` and the `<style>` block in each component |

### Adding a customer story

Create a folder `src/content/posts/gemeente-x/` (the folder name is the URL) with `index.md`, `logo.png` and `photo.jpg`:

```md
---
title: "Gemeente X"
date: "2027-01-15"
tags: ["klantverhalen"]
lead: "One sentence shown under the title and on the cards."
cover: "./logo.png"   # 1256×328 client logo banner
logoCover: true
photo: "./photo.jpg"  # bron: gemeente-x.nl
---

Text in Markdown… Images: `![Alt text](./kaartviewer.png)`, file in the same folder.
```

Tags: `klantverhalen` (Onze klanten), `nieuws` (Nieuws), `vacature`. Set `hidden: true` to build a post without listing it.

## Writing copy

The site addresses the reader in the professional jij-vorm, never with 'u'. This also applies to `public/llms.txt`.

- Write 'jouw' when the stress is on the reader's own things: jouw data, jouw organisatie, jouw bestaande services, jouw huidige viewer, de demo met jouw eigen data. Also write 'jouw' when the possessive opens the sentence ("Jouw stijlen exporteer je als SLD").
- Write 'je' when it is unstressed and in fixed phrases: je eigen GIS-server, op je website, je cv, "Staat je vraag er niet bij?".
- Write 'jij' only for emphasis ("jij bepaalt wie wat mag zien").
- Avoid 'je jouw' and 'jouw' twice in one sentence. If the thing does not really belong to the reader, rewrite the sentence: "De browser tekent de kaart zelf", not "Jouw browser …".
- Exception: the privacy policy keeps 'jouw gegevens' and 'jouw rechten'.

## Deploying

The site is published from `main` of [mapgallery/mapgallery](https://github.com/mapgallery/mapgallery) to GitHub Pages at https://mapgallery.eu. GitHub builds it: there is no upload step.

1. Check the build locally: `npm run build` must pass. Optionally look at the result with `npm run preview -- --port 4322`.
2. Commit and push:
   ```sh
   git add -A
   git commit -m "Describe the change"
   git push
   ```
3. The push starts `.github/workflows/deploy.yml`, which builds the site with `withastro/action` and publishes it. This takes about 30 seconds to 2 minutes. Follow it under the repository's **Actions** tab, or with `gh run watch`.
4. Check the live site. If the browser still shows the old version, reload with Ctrl+Shift+R.

The workflow can also be started by hand: **Actions → Deploy to GitHub Pages → Run workflow**.

Settings this relies on:

- **Settings → Pages → Source** is **GitHub Actions**, not "Deploy from a branch".
- `public/CNAME` holds the custom domain (`mapgallery.eu`). Don't remove it.
- `indexnow.yml` runs after every successful deploy. It reads `/sitemap.xml` and sends the URLs whose `lastmod` is less than 3 days old to IndexNow (Bing, Yandex, Seznam, Naver), using the `INDEXNOW_KEY` repository secret. The matching key file is `public/f763444c34ae41cb8706f7cb1c53ec67.txt`. Google has no such push: it rereads the sitemap and goes by `lastmod`. So when you change a page's text, set `updated` in its frontmatter (for the homepage: `updated` in `src/data/home.json`).

Rolling back: the last Publii version of the site is tagged `publii-final`. To return to it, run `git push --force origin publii-final:main` and set the Pages source back to **Deploy from a branch** (`main`, `/`). To undo a single change instead, use `git revert <commit>` and push.

`CLAUDE.md` (notes for Claude Code) is in `.gitignore` and stays local.

## Origin

The content was migrated once from the earlier Publii site. The migration script has been removed: `src/content` and `src/data` are now the source of truth.
