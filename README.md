# UNVEIL — A Simple Arrow Puzzle

The official UNVEIL website is a lightweight static HTML, CSS, and JavaScript site. It has no build step, external fonts, analytics, trackers, or cookie scripts.

## Local preview

From this directory, run a static server:

```sh
python -m http.server 8000
```

Open <http://localhost:8000/>. The pages can also be opened directly as HTML files.

## GitHub Pages

Enable GitHub Pages in repository settings for the branch and directory where these files are published (commonly `main` and `/ (root)`). This is a project site served below a repository-name path. Page, stylesheet, script, and favicon links are relative; subpages use `../` to return to the project root rather than assuming the domain root. Routes use directory `index.html` files: `about/`, `privacy/`, `terms/`, and `support/`.

No workflow or build system is required.

## Google Play listing

The official listing URL has not been supplied. Set `playStoreUrl` in `assets/site-config.js` once the verified listing exists. Until then, calls to action are marked as coming soon and point to the homepage availability note. The script accepts only HTTPS URLs on `play.google.com` under `/store/apps/details`.

## Legal pages

Privacy and Terms are marked as unpublished drafts and intentionally contain no policy or agreement language.

## Identity and media

Support: `hexnomad.dev@gmail.com`.

The homepage includes a cutout of the actual puzzle canvas in its framed hero, plus five supplied gameplay screenshots: the home board, a live puzzle, a custom puzzle preview, the puzzle library, and saved puzzles. Optimized WebP files are stored in `assets/gameplay/`; gallery images open at full size. The surrounding frame and caption are editorial site design, not app artwork. The favicon is a simple site monogram.
