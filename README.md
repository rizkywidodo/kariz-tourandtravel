# Kariz Tour & Travel

Multi-page Astro site for a Jabodetabek tour and vehicle rental business. Static output, no backend — every booking flow ends in a WhatsApp deep link.

Live: https://rizkywidodo.github.io/kariz-tourandtravel/

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build
npm run preview
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages automatically.

## Content

All tours, pricing, itineraries, and fleet data live in `src/data/tours.js` — add a new tour by adding one object to that array, no new pages needed.
