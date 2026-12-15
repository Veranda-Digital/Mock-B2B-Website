# Veranda Digital — Eleventy site

Static rebuild of the Veranda Digital Framer site using [Eleventy](https://www.11ty.dev/).

```bash
npm install
npm start        # dev server with live reload at http://localhost:8080
npm run build    # production output in _site/
```

## Where things live

```
src/
  index.njk                     Homepage — lists its sections in order (front matter)
  work-with-us.njk              Work With Us page (/work-with-us/)
  eval-kit.njk                  Evaluation Kit page (/eval-kit/)
  news.njk                      Newsroom index (/news/) — intro, filterable story grid, CTA
  news/*.md                     One Markdown file per story (/news/<slug>/)
  _data/
    site.json                   Site name, SEO, shared links, form action
    navigation.json             Header links + floating section-nav items for the homepage
    home/<section>.json         Copy + images for each homepage section
    workWithUs.json             Copy for the Work With Us page
    evaluation.json             Copy for the Evaluation Kit page
    newsroom.json               Newsroom page copy, story type colours, "keep reading" labels
    partnerCta.json             The closing "Open to discussions and partnerships." banner (Team + News pages)
  _includes/
    layouts/base.njk            HTML shell
    partials/                   head, header, footer, section-nav
    sections/home/<section>.njk One file per homepage section
    sections/work-with-us/      One file per Work With Us section
    sections/evaluation/        One file per Evaluation Kit section
    components/                 Reusable Nunjucks macros (button, icon, cards, badge, accordion, …)
  assets/
    css/theme/tokens.css        Colours, fonts, type scale, radii, shadows
    css/theme/typography.css    Heading / eyebrow presets
    css/components/*.css        One stylesheet per component
    css/sections/*.css          One stylesheet per section
    js/                         Small vanilla modules (hero animation, nav, reveals, counters…)
    images/, illustrations/     Site imagery
    video/hero/                 Homepage hero clips (video/sources/ holds the originals; not published)
```

## Common edits

- **Add a news story:** create `src/news/<slug>.md` with front matter (`title`, `newsType`
  — `Press Release` or `Article` —, `date` as `YYYY-MM-DD`, `description`, `heroImage`, optional
  `imagePosition` and `dateline`) and write the body in Markdown. `##` headings, lists, and links are
  styled automatically. For a pull quote use
  `<blockquote class="pull-quote"><p>…</p><footer><cite>Name</cite><span>Role</span></footer></blockquote>`;
  for an image use `<figure class="article-figure"><img …><figcaption>…</figcaption></figure>`.
  Add `status: pending` (or `draft: true`) to keep a story out of the built site. Put images in `src/assets/images/news/`.

- **Change copy or images:** edit the matching file in `src/_data/home/`.
- **Reorder / remove a homepage section:** edit the `sections` list in `src/index.njk`.
- **Re-theme:** change values in `src/assets/css/theme/tokens.css`.
- **Add an icon:** add a path to the `paths` map in `src/_includes/components/icon.njk`.
- **Evaluation Kit form:** submits to [Web3Forms](https://web3forms.com) using
  `evaluationForm.action` and `evaluationForm.accessKey` in `src/_data/site.json`. Submissions
  are emailed to the address registered with the access key. If `action` is cleared, the form
  falls back to opening the visitor's email app with the request pre-filled for `contact.email`.
- **Add a booking link:** set `contact.meetingUrl` in `src/_data/site.json` (e.g. a Calendly or
  HubSpot meetings URL). Until then, "Book a meeting" opens an email to `contact.email`.
- `/investors/` is a redirect stub to `/eval-kit/`, kept so old links keep working.

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys the site on every push to `main`
(or manually via **Actions → Deploy to GitHub Pages → Run workflow**).

In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

The workflow passes the Pages base path (`/Mock-B2B-Website/`) to Eleventy as
`ELEVENTY_PATH_PREFIX`; `HtmlBasePlugin` then prefixes every root-relative `href`/`src`.
Keep writing paths as `/assets/...` — for URLs outside those attributes (e.g. inline
`style`), use the `url` filter: `{{ "/assets/images/foo.jpg" | url }}`.
To preview the prefixed build locally:

```bash
ELEVENTY_PATH_PREFIX=/Mock-B2B-Website/ npx @11ty/eleventy --serve
```
