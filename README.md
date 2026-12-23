# Portfolio, version 4: Chennai to the world

    npm install
    npm run dev

Open http://localhost:3000. The current live site is not changed by anything in this folder.

## Edit

- `content/`: all text. `content/stops.ts` holds the station names in Tamil and English.
- Projects: only entries with `status: "live"` in `content/projects.ts` are shown. A new one needs a label in `components/matchbox.tsx`.
- EasyAPI is hidden: remove `hidden: true` in `content/products.ts` to show it.
- `components/scene.ts` draws the landscape; `STOPS` sets where each stop is and the time of day.
- `public/portrait.webp` was made from the earlier `profile2.jpeg`.
- `next.config.ts` redirects old addresses, including the archived projects.
