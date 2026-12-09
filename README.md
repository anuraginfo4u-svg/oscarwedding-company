# Oscar Wedding Company

Oscar Wedding Company is a responsive showcase website for a Kerala-based wedding photography and cinematography studio. The site presents the studio's approach, wedding stories, photography galleries, films, and contact options in an editorial-style layout.

## About the Project

The website focuses on visual storytelling: couples, ceremonies, candid moments, Kerala traditions, and cinematic wedding films. It is implemented as a single-page React experience with anchored navigation and immersive full-width sections.

The production interface is built to feel refined and image-led without relying on a heavy page structure. Most content is organized through purpose-built React components and shared gallery data.

## Design and Experience

- Editorial layouts with asymmetrical image compositions
- Cormorant Garamond, Bodoni Moda, and Nunito typography
- Warm ivory, cream, charcoal, and muted accent colors
- Subtle reveal, fade, hover, and carousel transitions
- Reduced-motion support for users who request it
- Smooth mouse-wheel and in-page navigation, with reduced-motion support
- Accessible keyboard controls, visible focus states, and a skip-to-content link
- Mobile navigation, swipe gestures, and touch-friendly controls

## Key Features

- Desktop and mobile navigation with links to the page sections
- Auto-playing hero carousel with manual previous/next controls and touch swipes
- "Gathered in Love" wedding photo gallery
- Photography and film collage with paginated spreads
- Embedded cinematic YouTube film
- Image lightbox with previous/next navigation, keyboard controls, counters, and swipe support
- Auto-playing Instagram-style photo strip with dots and manual controls
- Inquiry dialog with phone, WhatsApp, Instagram, and enquiry form tabs
- WhatsApp enquiry submission with the selected date, budget, and celebration details
- Fixed "Contact us" action
- Responsive footer with direct phone and email links
- SEO metadata, JSON-LD structured data, sitemap, robots rules, and a custom 404 page

## Tech Stack

- React 19
- React DOM 19
- TypeScript
- Vite 8
- Tailwind CSS 4 with the Vite Tailwind plugin
- Lucide React icons
- Lenis smooth scrolling
- CSS media queries and `prefers-reduced-motion`

## Project Structure

```text
.
├── public/
│   ├── images/          # Production image and logo assets
│   ├── robots.txt
│   ├── sitemap.xml
│   └── 404.html
├── src/
│   ├── components/     # Page sections, navigation, dialogs, lightbox, and reveal behavior
│   ├── utils/
│   │   └── gallery.ts   # Shared photo items, gallery collections, and carousel helpers
│   ├── App.tsx          # Main page composition and shared application state
│   ├── index.css        # Tailwind entry and global visual styles
│   └── main.tsx         # React application entry point
├── index.html           # HTML entry, metadata, social tags, and JSON-LD
├── vite.config.ts       # Vite, React, Tailwind, aliases, and asset build handling
└── package.json
```

Important component files include:

- `src/components/HeroSection.tsx`
- `src/components/AboutSection.tsx`
- `src/components/GatheredSection.tsx`
- `src/components/PinnedInterludeSection.tsx`
- `src/components/PhotographyFilmsSection.tsx`
- `src/components/MomentsInBetweenSection.tsx`
- `src/components/DocumentCelebrationSection.tsx`
- `src/components/TheLittleThingsSection.tsx`
- `src/components/InstagramSection.tsx`
- `src/components/FooterSection.tsx`
- `src/components/InquiryModal.tsx`
- `src/components/LightboxModal.tsx`

## Getting Started

### Requirements

- Node.js
- npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Vite serves the project on `http://localhost:3000` and exposes it on `0.0.0.0`.

### Production Build

```bash
npm run build
```

The generated static website is written to `dist/`.

To inspect the production build locally:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port 3000 |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally for inspection |
| `npm run lint` | Runs the TypeScript compiler without emitting files |
| `npm run clean` | Removes `dist/` and `server.js` |

## Image and Asset Management

Website photography and brand assets are stored in `public/images/`. Components reference these files with root-relative paths such as `/images/Hero1.web.jpg`.

Shared image data and descriptive alt text are maintained in `src/utils/gallery.ts`. Other sections also define local `PhotoItem` values when the image belongs to a specific component.

Photography is delivered as responsive WebP candidates at widths matched to the source, with the original image retained as a fallback. Image dimensions are generated from the source library and attached to rendered images to reserve their layout space. Below-the-fold galleries use native lazy loading and asynchronous decoding; the active hero image is prioritized and the next slide is prepared only when selected. The featured film is represented by a frame extracted from the film itself until a visitor opens it, and the YouTube embed is lazy-loaded.

`npm run dev` and `npm run build` refresh the local image-dimension manifest and ensure the featured film has a browser-friendly H.264 rendition and a lightweight WebP poster. The H.264 copy preserves the original 1080p/60fps video and audio while reducing its bitrate; the original video is retained. Production builds generate responsive WebP variants for the website and couple galleries while preserving original photographs as format fallbacks. Run `npm run optimize:video:force` to regenerate the video derivatives after changing the source film.

The design uses Google Fonts for Cormorant Garamond, Bodoni Moda, and Nunito. Fonts are loaded through `index.html` and mapped to Tailwind theme variables in `src/index.css`.

The Vite build also copies `src/assets/` into `dist/src/assets/` when it exists, supporting any root-relative references to source assets.

## Responsive Behavior

Tailwind breakpoints control the layout changes:

- Mobile: compact navigation, stacked sections, 2-column galleries, and swipe-enabled carousels
- Tablet: increased typography and spacing, 3-column gallery layouts, and broader image compositions
- Desktop: full navigation, multi-column editorial grids, overlap effects, and larger fixed-width containers

The same photo and lightbox components are reused across breakpoints. Layout classes adjust image proportions and spacing rather than switching to separate page implementations.

Reduced-motion preferences disable reveal movement and the key CSS animations while preserving normal interaction behavior.

## Deployment

The project builds to a static `dist/` directory and can be deployed to a static host or CDN.

Before deployment:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Deploy the contents of `dist/`, not the repository root.
4. Configure the host to serve `404.html` for unknown routes.
5. Keep `robots.txt` and `sitemap.xml` available at the domain root.

The canonical domain, Open Graph metadata, sitemap, and schema currently use `https://oscarweddingcompany.com/`. This value should be updated consistently if the production domain changes.