# Shreesh Dwivedi - Portfolio

A self-contained static portfolio. No build step, no framework - plain HTML, CSS, and vanilla JS.

## Structure

- `index.html`, `about.html`, `projects.html`, `experience.html`, `trajectory.html`, `toolkit.html` - core pages
- `civicspot.html`, `querify.html`, `llama3-qa-system.html`, `sentiment-spark.html`, `video-detection.html` - individual project case studies
- `styles.css`, `script.js` - shared stylesheet and behavior across every page
- `assets/` - screenshots, the QuantAI logo, and the profile photo
- `favicon.svg`, `robots.txt`, `sitemap.xml` - site metadata

## Running locally

Open `index.html` directly in a browser, or serve the folder with any static server (e.g. VS Code's Live Server extension, or `python3 -m http.server`).

## Features

- Sidebar navigation with grouped sections (Menu / Resources / Connect)
- Light / dark / auto theme, saved across visits
- A Contact popup (click "Contact" in the sidebar) with one-click email compose, copy-to-clipboard, and social links
- Keyboard shortcuts: `1`-`6` jump between core pages, `7` opens the Contact popup
- Live local-time display in the Contact popup and on the About page

## Before publishing

- Confirm `robots.txt` and `sitemap.xml` point to your actual deployed domain (currently set to `shreesh.site` as a placeholder).
- Compress `assets/quantai-logo.png` (currently ~397 KB) before deploying - it's an oversized file for a small logo mark.
