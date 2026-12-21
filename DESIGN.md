# Shrina’s craft table

Research is a craft. Show how a question changed, what people did and which decision followed. Write in Shrina’s voice. Preserve participant counts, team credits, limitations and the distinction between a concept, a tested prototype and a released product.

## Materials

`src/layouts/Site.astro` loads `src/styles/style.css` before each page’s styles. The shared palette comes from the craft table identity boards.

| Material | CSS variable | Color | Use |
| --- | --- | --- | --- |
| Oat paper | `--paper` | #f5f1e0 | Main canvas |
| Blush felt | `--pink` | #ffd9d8 | Tape, patches, highlights |
| Cloud gingham | `--blue` | #d9e9fb | Notes, stamps, stitching |
| Berry jam | `--red` | #68012e | Headings, links, primary actions |
| Cocoa ink | `--ink` | #451910 | Body text and linework |
| Moss thread | `--moss` | #565429 | Captions, borders, thread |

- **Borel** gives short greetings and margin notes a handwritten voice. Use `.hand`, six words or fewer, with room above the letters.
- **Lora** carries the 44, 30 and 22 px heading hierarchy and 18 px case study prose. The homepage headline scales up to 61 px.
- **Quicksand** carries navigation, buttons, tags, summaries and metadata. Fontsource 5.3.1 Latin WOFF2 files and their Open Font Licenses live in `public/assets/fonts/`.

## Illustrations and layout

Keep linework rounded, slightly uneven and about 2.5 units thick. Use small rotations for paper and taped elements. The shared SVG symbols in `src/assets/craft/doodles.svg` are decorative. Put the actual label in the HTML. Keep the handwritten name plain and mark the active navigation link with a berry dotted line. The four-hole button in `src/assets/craft/button.svg` is the favicon.

- **Home** brings together two overlapping Polaroids, ricrac divider, pinboard, gingham About section and striped postcard. About is an anchor in `src/pages/index.astro`.
- **Work** shares project mascots with the homepage and case covers. Give each article one link and a clear project name. Upcoming work has a label without a link.
- **Case studies** pair original project images with small illustrated stickers. Keep the reading column quiet. Use a grid-paper margin, a summary note and stitched section breaks. Galleries scroll within the sheet on narrow screens.
- **Coffee Table** pairs each illustrated object with a matching `data-hobby` button and a story in `src/data/hobbies.ts`. Keep keyboard, pressed-state, live-region and reduced-motion support.
- **Contact** uses an illustrated stamp and links to the two DOCX files from `#resumes`.
- **404** uses root-relative assets and navigation so the page works at nested paths.

## Rendering and media

GitHub Pages serves the HTML, styles and illustrations directly. Use SVG for the hand-drawn artwork so the strokes stay sharp at any screen density. The hero uses responsive images from `src/assets/photos/`. The bear and chick in `CrochetCrew.astro` use outlines traced for their specific photos. Adjust the paths if either photo changes. Keep the homepage and project archive usable without JavaScript.

Give gallery images their original pixel dimensions to reserve space before loading. Link the entire frame to the original and keep the magnifier next to the caption. Use lossless WebP for dense tables and text. For photos, use appropriately sized versions with `srcset` and `sizes`.

After replacing a source image listed in `_tools/optimize_images.cjs`, run `npm run images`. Check the reported dimensions against the Astro gallery components and include the generated WebP files in `public/assets/`.

## Development

Use Node 24 and `npm ci` to install the locked dependencies. Run `npm run dev` for local editing.

- Edit page content in `src/pages/` and shared navigation, metadata and footers in `src/layouts/Site.astro`.
- Edit the pinboard, featured projects and reading order in `src/data/projects.ts`. Each case study uses `src/layouts/CaseStudy.astro` with cover and summary slots.
- Coffee Table artwork lives in `src/hobbies/`. Only this page loads the interactive script in `src/scripts/coffee-table.ts`.
- Astro generates versioned filenames for imported styles, scripts and illustrations. Files under `public/` keep their original URLs.

## Publishing

GitHub Pages publishes the root of `main` at `https://shrinatyarla.com/`. Run `npm run build:pages` to check types, build Astro, run the link tests and copy the tested files into the publishing directory. Preview with `npm run preview`.

Commit the generated root HTML, `_astro/`, `assets/`, icons and `CNAME` alongside the source changes. Edit static files in `public/`. The root copies are generated. Keep `.nojekyll` so Pages serves the `_astro/` folder. The copy step retains older files, so remove obsolete files from the publishing directory when retiring a page or download.

The optional workflow template in `_tools/pages.yml.example` is for a future switch to GitHub Actions. Activate it as `.github/workflows/pages.yml` only when Pages uses GitHub Actions as its source.
