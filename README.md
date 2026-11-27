# Lucio's personal site

The personal pages use plain HTML and one shared stylesheet, with no build step. Optional JavaScript displays article view counts. HEARD keeps its original landing-page design and dependencies.

Run a local preview from this directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000>.

- `index.html` contains the introduction, selected projects, and latest writing.
- `projects.html` lists the projects; `projects/` contains their notes.
- `heard.html` has the original HEARD landing page and build notes, using `css/heard.css`, `css/themes.css`, and `javascript/heard.js`.
- `blog.html` lists the posts; `blog/` contains the articles and drafts.
- `blog/diagrams/` contains the governance article's original Mermaid source. The article renders Mermaid in place using `javascript/diagrams.js` and a pinned CDN dependency; its layout is compact and horizontally scrollable.
- `javascript/views.js` reads the existing Cloudflare view counter on the home and blog indexes and records a view when an article opens. It displays totals on every host, including local previews; only article opens on the production domains increment live counts. Counters stay hidden if the service is unavailable.
- `css/style.css` controls the appearance of the personal pages.
- `template.html` is a starting point for a new project page.

Edit content directly in the HTML. When adding a project or post, add its link to the appropriate index and update `sitemap.xml`. Use relative paths for internal links and local assets so the pages also work when opened directly from disk. The personal pages have ordinary HTML navigation and footers, linked screenshots, and native `<details>` galleries. Video demos are links to YouTube. HEARD retains its original lightbox and live repository counts.

The `application/ld+json` blocks are search metadata, not executable scripts.

The existing counter Worker is `https://views.luciobaiocchi1.workers.dev/views`: `GET ?slug=blog/ai` reads a count; `POST` increments it. It uses a `VIEWS_KV` binding; preserve the historical `blog/ai` key. Verified on 27 November 2026: the Worker returned HTTP 200 and 173 views for that key. The local counter integration has been restored; no Worker or site deployment was performed. Counts represent page opens, including reloads, rather than unique visitors or link clicks.

Verified counter writes on 27 November 2026: POST to the separate `test/counter-verification` key returned 1; a subsequent GET confirmed 1. Article totals were not incremented by this test. Mermaid now renders directly in the article with a compact horizontal layout and a 25rem viewport height.
