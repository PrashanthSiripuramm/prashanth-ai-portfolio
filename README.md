# Siripuram Prashanth — Portfolio

Static, responsive portfolio for Siripuram Prashanth. The site uses plain HTML, CSS, and JavaScript; no build step or runtime secrets are required.

## GitHub Pages deployment

Push changes to `main` to run the GitHub Actions workflow in `.github/workflows/pages.yml`. It publishes the site and assets to GitHub Pages.

## Site behavior

- The hero features a layered neural-network visualization with animated signals, a responsive portrait, and resume-grounded portfolio highlights. Animation respects reduced-motion preferences.
- The portfolio assistant searches the supplied resume and project information locally in the browser. It is not connected to a live LLM.
- The contact form opens a prefilled email draft; the website does not send or store form submissions.
- The downloadable resume and profile photo are in `assets/`.
