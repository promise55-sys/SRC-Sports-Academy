SRC Sports Academy — Local dev & deployment

Overview

This repository is a static website for SRC Sports Academy (Pentecost University). It is composed of HTML, CSS, JS and static assets under `images/` and `videos/`.

Local development

You can serve the site locally with a simple static server. From the project root run:

```bash
# Python 3
python -m http.server 8000

# or Node (http-server)
npx http-server -c-1 . -p 8000
```

Open http://localhost:8000 in your browser.

What I changed

- Added CSS variables and accessibility focus styles in `css/style.css`.
- Added a quick seat reservation form and improved event modal behavior in `events.html`.
- Added booking reference generation and reservation details storage in `js/main.js`.
- Injected OpenGraph meta tags and a JSON-LD sample for events in `events.html`.
- Added a cookie consent banner and analytics stub (front-end only) in `js/main.js`.
- Added a simple README with dev steps.

Next recommended steps

- Replace front-end localStorage seat tracking with a server-side API to avoid race conditions.
- Add real analytics and cookie management with a consent manager.
- Optimize images (WebP) and serve via CDN for production.
- Add CI configuration and automated deploy (Vercel/Netlify/GitHub Pages).

If you want, I can continue by standardizing header/footer across pages and adding OG/meta tags to all pages.
