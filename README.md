# REKAT K7

A lightweight, mobile-first Astro website for Remaja Katolik Katedral Jakarta. The site is written in Indonesian; page structure and code comments are in English.

## Run locally

```sh
npm install
npm run dev
```

Build the static site with `npm run build`, then preview it with `npm run preview`.

## Content to add

- Replace or add photos in `public/assets/photos/`. Existing photos are included as a starting point and have not been edited. The circular REKAT logo is used in the header and footer, and the square logo is resized for the favicon; source originals remain unchanged.
- Add event, gallery, and reflection content in `src/data/events.json`, `src/data/gallery.json`, and `src/data/news.json`.
- Add final community copy to the About page and narration fields in the JSON files.
- Set official social, WhatsApp, and contact links in `src/data/site.json`.
- Set the production domain in `astro.config.mjs` and update `public/robots.txt` before deployment.

`events.json` accepts an array of objects with `id`, `title`, `date` (`YYYY-MM-DD`), `time`, `location`, `description`, `image`, `category`, and `isUpcoming`; `registrationUrl` is optional. `gallery.json` accepts `id`, `src`, `alt`, `title`, and `category`. `news.json` accepts `id`, `title`, `excerpt`, `date`, and `contentUrl`. Use public URLs such as `/assets/photos/your-photo.webp` for media.

The site has no database or form service connected. Empty content lists intentionally show a friendly editorial placeholder until your content is ready.

### Event photo wall

The home page photo wall displays up to five event records with images, ordered by date, and reduces the number shown on narrower screens. Until event records include images, it falls back to the photos in `gallery.json`. The final event data management and authoring mechanism (for example, a CMS, API, or manual JSON editing) is intentionally undecided and should be chosen later.
