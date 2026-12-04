# Ranim Neji — Portfolio

A responsive, static-friendly portfolio for Ranim Neji, built with semantic HTML, CSS, and vanilla JavaScript. The experience defaults to English and also supports French and Arabic with RTL layout, persistent dark/light mode, project detail dialogs, visual lightboxes, and a truthful `mailto:` contact fallback.

## Run locally

From the project root, start a static server:

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Then open `http://localhost:3000`.

## Deploy as a static site

The project can be published on GitHub Pages or any static host. Upload the repository contents as-is; `index.html` is the entry point and all assets are already arranged at the site root so the same paths work in local preview and production.

## Content notes

The project content is based only on the supplied portfolio brief, the four certificates read from the shared Google Drive folder, and the public Smart2Gether LinkedIn post. Certificate cards link back to the public Drive files; the Power BI card preserves the certificate's own note that it is not an official Microsoft certification. The Smart2Gether gallery uses photos exposed by the user's LinkedIn post and links back to that post. No professional employment, project outcomes, user counts, or repository URLs have been invented. The project visuals are abstract UI illustrations, not claimed to be real screenshots. The CV is generated from the same verified facts.

The responsive graphic-design carousel includes all 16 distinct pieces from the supplied image, PDF and ZIP sources. The dated work is ordered by the dates printed on the artwork; undated pieces follow. Duplicate exports are shown once, and the original source folder is excluded from deployment. The refreshed English LinkedIn launch visual is `linkedin-portfolio-launch-en.png`.

## Files

- `index.html` — page structure and accessible dialog shells.
- `styles.css` — design tokens, responsive layout, dark/light themes, RTL and reduced motion.
- `script.js` — translations, project data, interactions, local persistence, mailto fallback.
- `assets/` — favicon, project covers, optimized graphic-design artwork, LinkedIn covers, certificate previews/source files, and Smart2Gether post photos.
- `manus-routes.json` — single-page route manifest.
- `Ranim-Neji-CV.pdf` — downloadable CV.
