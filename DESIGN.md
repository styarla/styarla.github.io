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
- **Lora** carries the 44, 30 and 22 px heading hierarchy and 18 px case study prose. The homepage headline scales with the laptop screen.
- **Quicksand** carries navigation, buttons, tags, summaries and metadata. Fontsource 5.3.1 Latin WOFF2 files and their Open Font Licenses live in `public/assets/fonts/`.

## Illustrations and layout

Keep linework rounded, slightly uneven and about 2.5 units thick. Use small rotations for paper and taped elements. The shared SVG symbols in `src/assets/craft/doodles.svg` are decorative. Put the actual label in the HTML. Use the supplied `src/assets/craft/shrina.ux.svg` wordmark on its own on every page. The navigation links to Home, Work, About and Contact. Mark the active link with a berry dotted line at the top. On scroll, show all four icons in a pink stitched bar and keep only the active label visible. Use the same expanded and compact styles on every page. Track sections on the homepage and highlight Work on case studies. On the 404 page, show the Home label as a return route without marking it current. The four-hole button in `src/assets/craft/button.svg` is the favicon.

- **Home** brings together the MacBook desk scene, cream-white pinboard, gingham About section and striped postcard. Keep the `#about` anchor for links to the introduction.
- **About** lives at `/about.html`. The star on Shrina’s Polaroid (IMG_4664) links the introduction to the Luna prototype story. Use the original prototype photos and keep the links to work, résumés and Contact.
- **Work** shares project mascots with the homepage and case covers. Give each article one link and a clear project name. Upcoming work has a label without a link.
- **Case studies** pair original project images with small illustrated stickers. Keep the reading column quiet. Use a grid-paper margin, a summary note and stitched section breaks. Galleries scroll within the sheet on narrow screens.
- **Contact** uses an illustrated stamp and links to the two DOCX files from `#resumes`.
- **404** uses root-relative assets and navigation so the page works at nested paths.

## Rendering and media

GitHub Pages serves the HTML, styles and illustrations directly. Use SVG for the hand-drawn artwork so the strokes stay sharp at any screen density. The homepage uses responsive photos from `src/assets/photos/`. The four wall prints use IMG_5653 (parcels), IMG_2520 (MoMA), IMG_2275 (Times Square) and IMG_4763 (shore). The fifth uses `src/assets/craft/heart.svg`.

Edit the scene in `src/components/DeskHero.astro` and `src/styles/desk.css`. The laptop shows a Figma-style workspace. Keep the toolbar in the decorative `workspace.svg` background and the heading and work link in HTML. Scale the artboard and selection handles relative to the screen container. If you replace `workdesk.webp`, check the screen and journal alignment. Keep the navigation above the centered desk at all screen sizes. On desktop, place the wordmark on the left and the links on the right against the plain cream background.

The bear and chick in `CrochetCrew.astro` use outlines traced for their specific photos. Adjust the paths if either photo changes. Keep the homepage and project archive usable without JavaScript.

Give gallery images their original pixel dimensions to reserve space before loading. Link the entire frame to the original and keep the magnifier next to the caption. Use lossless WebP for dense tables and text. For photos, use appropriately sized versions with `srcset` and `sizes`.

After replacing a source image listed in `_tools/optimize_images.cjs`, run `npm run images`. Check the reported dimensions against the Astro gallery components and include the generated WebP files in `public/assets/`.

## Development

Use Node 24 and `npm ci` to install the locked dependencies. Run `npm run dev` for local editing.

- Edit page content in `src/pages/` and shared navigation, metadata and footers in `src/layouts/Site.astro`.
- Edit the pinboard, featured projects and reading order in `src/data/projects.ts`. Each case study uses `src/layouts/CaseStudy.astro` with cover and summary slots.
- Astro generates versioned filenames for imported styles, scripts and illustrations. Files under `public/` keep their original URLs.

## Publishing

GitHub Pages publishes the root of `main` at `https://shrinatyarla.com/`. Run `npm run build:pages` to check types, build Astro, run the link tests and copy the tested files into the publishing directory. Preview with `npm run preview`.

Commit the generated root HTML, `_astro/`, `assets/`, icons and `CNAME` alongside the source changes. Edit static files in `public/`. The root copies are generated. Keep `.nojekyll` so Pages serves the `_astro/` folder. The copy step retains older files, so remove obsolete files from the publishing directory when retiring a page or download.

The optional workflow template in `_tools/pages.yml.example` is for a future switch to GitHub Actions. Activate it as `.github/workflows/pages.yml` only when Pages uses GitHub Actions as its source.
