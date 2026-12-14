# Atelier Nove — interior design studio website

A five-page static website for an interior design studio: Home, Services, Projects, Studio and a multi-step quote request form. No build step: every file is served as-is, so it runs on GitHub Pages, Vercel or any static host.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services, engagement models and FAQ |
| `projects.html` | Filterable project gallery with a full-screen viewer |
| `studio.html` | About the studio, working principles and team |
| `quote.html` | Four-step quote request form |

## How it is put together

- `css/site.css` holds the shared styles; each page adds a few of its own in its `<head>`.
- `js/motion.js` runs the animations: scroll reveals, parallax, the pinned horizontal gallery, the custom cursor and the page transitions. It respects the visitor's "reduce motion" setting.
- `js/dc-lite.js` renders each page's `<template id="tpl">` with [Preact](https://preactjs.com) 10.24.3 (MIT licence, loaded from jsDelivr with an integrity check), using the page's logic in `js/pages/`.
- Photos are in `assets/img/`.

## Run it locally

Any static server works, for example:

```sh
npx serve .
```

Then open http://localhost:3000.

## Before going live

- The studio details are sample content: the Pune address, phone number (+91 20 4860 2214), email (hello@ateliernove.in), team names, prices, timelines, project locations and years. Swap in the real ones before using the site for a real business.
- The quote form only shows a confirmation on screen; it does not send the answers anywhere yet. Connect it to a form service or your own backend.
- Budget options in the quote form are in Indian rupees; change them in `js/pages/quote.js` if needed.
- The photos come from Unsplash and Pexels. Check each image's licence, or replace them with your own project photography.
