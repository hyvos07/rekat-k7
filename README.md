Made with GPT 6 - Luna. I just want to test this model's capability :D

I decided to bundle all locally for now, from images to gallery. Working on the dashboard later (not sure when).

## Run locally

Install dependencies and start the Astro development server:

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:4321`).

Build and preview the static site locally:

```sh
npm run build
npm run preview
```

## Events

`src/data/events.json` is the local and build-time fallback. The deployed site reads its current event list from the `events.json` value in Cloudflare KV when the Pages Function is configured.

```json
[
  {
    "id": "retreat-2026",
    "createdAt": "2026-12-01T10:00:00+07:00",
    "title": "Retreat REKAT",
    "date": "2026-12-20",
    "time": "09.00-15.00 WIB",
    "location": "Gereja Katedral Jakarta",
    "description": "Sehari untuk berdoa, bermain, dan bertumbuh bersama.",
    "image": "/assets/photos/20261220_Retreat_REKAT.webp",
    "category": "Doa dan kebersamaan",
    "registrationUrl": "https://example.com/register"
  }
]
```

`id`, `title`, `date`, `time`, `location`, `description`, `image`, and `category` describe the event. `createdAt` determines which event is treated as the latest on the homepage. `registrationUrl` is optional. Use dates in `YYYY-MM-DD` format and reference optimized images with paths beginning `/assets/`.

### Connect Cloudflare KV

1. In the Cloudflare dashboard, open **Workers & Pages → KV** and create a namespace, for example `rekat-k7-events-prod`.
2. Open the namespace and add a key named `events.json`. Set its value to the complete JSON array of events (the example above is a valid starting point).
3. Open the REKAT Pages project and go to **Settings → Bindings → Add → KV namespace**.
4. Set **Variable name** to `EVENTS_KV`, choose `rekat-k7-events-prod`, save the binding, and redeploy the project so the Pages Function can access it. [Cloudflare Pages KV binding instructions](https://developers.cloudflare.com/pages/functions/bindings/)
5. Open `https://rekatk7.dnlmn.dev/api/events`. It should return the event array as JSON. Refresh the homepage to see the latest event.

For future event edits, update the `events.json` value in the KV dashboard. No code change or site deployment is needed. KV changes can take about a minute or longer to appear everywhere. If the KV value is missing or invalid, the homepage keeps its build-time fallback from `src/data/events.json`.

`npm run dev` uses the local fallback; Cloudflare Pages Functions run in Cloudflare Pages or its local Pages runtime, not in Astro's development server.

## Gallery photos

The current gallery is generated automatically from image files in `public/assets/photos/`; it does not read a `gallery.json` file. Photo titles and dates are derived from filenames such as `20261220_Retreat_REKAT.webp`.

Keep original photos in `assets/source-images/photos/`, then generate the optimized WebP files:

```sh
npm run optimize:assets
```

For a future JSON-backed gallery, an item could use this shape:

```json
[
  {
    "id": "retreat-2026",
    "src": "/assets/photos/20261220_Retreat_REKAT.webp",
    "title": "Retreat REKAT",
    "alt": "Remaja REKAT berkumpul dalam kegiatan retreat",
    "date": "2026-12-20",
    "width": 1600,
    "height": 1200
  }
]
```
