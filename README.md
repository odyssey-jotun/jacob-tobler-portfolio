# Jacob Tobler, miniature painting portfolio

A portfolio site for Jacob Tobler's commission miniature painting, plus a fill-in template and print versions of both.

| Path | What it is |
| --- | --- |
| `index.html` | The sample portfolio site, built from Jacob's own photos |
| `template/index.html` | The same site as blank frames, with the guide to choosing, photographing and captioning work |
| `print/samples.html`, `print/template.html` | Letter-size landscape versions, printed to `print/samples.pdf` and `print/template.pdf` |
| `css/site.css` | Styles for the site and the template page |
| `img/` | Graded photos (used by the print pages); `img/web/` holds the WebP copies the site loads |
| `fonts/` | Barlow and Barlow Condensed, self-hosted (SIL Open Font License, see `fonts/OFL.txt`) |
| `tools/` | Scripts for web images, PDFs and screenshots |

## Before it goes live

- Fill in the blue placeholder text: prices per level, deposit, turnaround, email and Instagram handle.
- Point the "Email Jacob" button at his address (`href="mailto:..."`, marked with a comment in `index.html`).
- Confirm the working titles: Lantern-bearer, Winged rider, Armored rider, Goblin boss, Frost mage.
- Remove `<meta name="robots" content="noindex">` from `index.html` so search engines can list it.

## Adding a piece

1. Save the graded photo in `img/` as a JPEG (any size up to 1600px on the long side).
2. Run `node tools/web-images.cjs` from the repo root to make the WebP copies.
3. In `index.html`, copy one `<article class="feature">` block (or a gallery `<figure>`), change the image names, the spec rows and the note. Alternate the `flip` class so the big photo switches sides.

Every image tag lists both sizes, for example:

```html
<img src="img/web/name-800.webp" srcset="img/web/name-800.webp 800w, img/web/name-1600.webp 1200w"
     sizes="(max-width: 760px) 100vw, 620px" width="1200" height="1600" alt="What the photo shows" loading="lazy" decoding="async">
```

Portrait photos are 1200 x 1600, so their large copy is listed as `1200w`; landscape photos are 1600 x 1200 and list `1600w`.

## Printing the PDFs

```sh
npm i -D playwright sharp && npx playwright install chromium
cd print && node ../tools/render.cjs samples && node ../tools/render.cjs template
```

Photos were graded with a light touch (6% more saturation, 4% more contrast) and every copy is saved without camera metadata, so no location data ships with the images.
