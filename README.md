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

## Deploying

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**. `public/CNAME` keeps the custom domain. `indexnow.yml` still runs daily against `/sitemap.xml`.

## Origin

The content was migrated once from the earlier Publii site. The migration script has been removed: `src/content` and `src/data` are now the source of truth.
