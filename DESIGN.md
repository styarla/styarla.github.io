# shrina.ux design guide

The homepage sets the visual direction for the portfolio. Use a warm paper background, dark text, red italic highlights and small details inspired by early desktop computers. Keep the language conversational. Ground research claims in methods, participant counts, evidence and outcomes.

## Shared styles

Load `css/style.css` first on every page. It defines the palette, fonts, header and footer, buttons, links and project covers.

| Token | Color | Use |
| --- | --- | --- |
| `--paper` | #fcf9f0 | Page background |
| `--ink` | #282126 | Body text and primary buttons |
| `--red` | #ae353c | Heading accents, active navigation and focus outlines |
| `--rule` | #d8cfc3 | Section dividers |
| `--secondary` | #50484a | Introductions and captions |
| `--panel` | #f2ecde | Summaries, research notes and hobby details |
| `--pink`, `--blue`, `--sage` | #ebcdd7, #cadcec, #d8dfbe | Project covers, résumé cards and metrics |

Use Outfit for headings and body copy. Wrap a short phrase in a heading with `<em>` for italic Newsreader. Use `.label` for short monospace details. Both variable fonts are served locally with their licenses in `assets/fonts/`.

The site uses static HTML. Keep header links and footers consistent across all nine pages. Mark the current page with `aria-current="page"`. In case studies, mark Work with `aria-current="location"`. The About link points to `index.html#about`.

## Page layouts

- **Home** uses `css/home.css` and the illustration in `assets/desktop.svg`. A primary button leads to selected work. The Coffee Table link sits beside it.
- **Work** uses `css/archive.css`. Each project in `.work-grid` has a pastel cover, discipline, title, short description and one `.card-link` that extends across the card. Reuse the project’s cover class on the homepage and case study. Keep upcoming projects unlinked.
- **Case studies** share `css/case-study.css`. Lead with the project name, headline, image and metadata. Use a summary followed by numbered sections. Keep prose in the reading column and allow galleries, findings and metrics to span the wider layout. Galleries scroll horizontally on phones.
- **Coffee Table** uses `css/coffee-table.css` and `js/coffee-table.js`. Each illustrated object and its matching button share the same `data-hobby`. Preserve keyboard access, pressed states, the live detail panel and reduced motion support.
- **Contact** uses `css/contact.css` and `assets/mail.svg`. Link to the downloadable Word documents in `assets/` from `#resumes`.

Check desktop and mobile widths after editing shared components. Verify that local links, images and downloads work and that long titles wrap without clipping.

## Publishing style changes

After editing CSS or JavaScript, run `python3 _tools/version_assets.py` from the repository root and commit the updated HTML alongside those files. The script uses each file’s content to set its `?v=` value so returning browsers fetch changed styles and scripts. Test the Projects page with a previous release in the browser cache as well as in a fresh session.
