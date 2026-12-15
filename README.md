# Oscar Wedding Company

The Oscar Wedding Company website is a responsive React experience for wedding photography, wedding films and real couple stories. The project is built with React, TypeScript, Vite and Tailwind CSS.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run locally

```bash
npm ci
npm run dev
```

Vite starts at `http://localhost:3001`. The development server is also available on the local network.

## Validate and build

```bash
npm run lint
npm test
npm run build
```

`npm run lint` runs the TypeScript check, and `npm test` runs the existing gallery and responsive-image tests. The production build is written to `dist/`, including route-specific HTML head metadata for the home page, studio locations, beauty stories and individual couple stories. The build lifecycle refreshes the generated image-dimension manifest. Vite preserves the original public image files at their existing paths and adds separate responsive WebP variants in `dist/`.

To preview the production build locally:

```bash
npm run preview
```

To remove generated build output:

```bash
npm run clean
```

## Deploy

Deploy the contents of `dist/` to a static hosting provider. Serve the generated route-specific `index.html` files for `/locations`, `/beauty-stories` and `/stories/*` so their metadata is available on direct requests and refreshes. Avoid rewriting these paths to the root `index.html`. Keep the included `404.html` available as the host's not-found response for unknown URLs. The root `robots.txt` and `sitemap.xml` must remain publicly accessible.

The canonical website origin used in page metadata and the sitemap is `https://oscarweddingcompany.com/`. If the production domain changes, update the origin consistently in `index.html`, `src/App.tsx`, `public/robots.txt` and `public/sitemap.xml`.

## Project layout

```text
public/                 Website photography, films, icons, fonts and crawl files
public/Couplesimg/      Individual couple story galleries
public/Heroimages/      Responsive homepage hero artwork
scripts/                Build-time media and cleanup scripts
src/components/         Page sections, story pages and interactions
src/utils/              Gallery data, contact links and image dimensions
index.html              Base metadata and photography business structured data
vite.config.ts          Vite configuration and generated image delivery
```

The `/stories/<slug>` pages are defined in `src/utils/coupleStories.ts`; route-specific titles, descriptions, canonicals, social metadata and WebPage structured data are updated by the app. Page URLs are listed in `public/sitemap.xml`.

## Photography and media

Keep the existing public asset folders, filenames and original files intact. Gallery data, responsive hero sources, couple stories and build-time image discovery reference images across these folders. The Vite build creates optimized delivery copies in `dist/` while retaining the source assets in `public/`.

The scripts `npm run optimize:video` and `npm run optimize:video:force` explicitly regenerate the featured film delivery copy and poster in `public/`. Do not run these commands as part of routine installation or builds; they can replace the existing video and poster assets.
