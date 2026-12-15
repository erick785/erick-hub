# erick-hub

Erick Yan's personal website repository.

## Design & Prompt Assets

- [`docs/prompts/erick-hub-collage.md`](./docs/prompts/erick-hub-collage.md) — Adapted Collage / Cutout Animation prompt tailored for `erick-hub` (React + bilingual ZH/EN + Cloudflare Pages, supporting both full-site collage system and 10 s loop/scroll-driven hero sequence)
- [`docs/prompts/06-collage.md`](./docs/prompts/06-collage.md) — Verbatim upstream Collage / Cutout Animation prompt from [`Vincentwei1021/mg-styles-15`](https://github.com/Vincentwei1021/mg-styles-15) (MIT)
- [`docs/prompts/rubric.md`](./docs/prompts/rubric.md) — Independent review rubric from [`Vincentwei1021/mg-styles-15`](https://github.com/Vincentwei1021/mg-styles-15) (MIT)
- [`THIRD_PARTY_LICENSES.md`](./THIRD_PARTY_LICENSES.md) — Third-party license notices and full MIT license text

## Running the zine

Use Node 24 and run `npm ci` followed by `npm run dev`. The static build command is `npm run build` and the Cloudflare Pages output directory is `dist`. Serve `dist` at the domain root. The hash routes also accept direct paths such as `/about` and `/contact`. [Cloudflare Pages SPA fallback](https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering) serves the app for unknown paths. `public/_headers` defines [static response headers](https://developers.cloudflare.com/pages/configuration/headers/). Use a new URL when changing an immutable asset under `/assets/` or `/fonts/`. No network service or API key is required.

For local verification, run `npm run preview -- --host 127.0.0.1 --port 5318 --strictPort`. In a second terminal run `npm run check:audio`, `npm run check` and `npm run review -- review/v6` with Google Chrome installed. Run `npm run pointing` to verify fingertip alignment across six screen sizes, a live resize and a touch selection. The scripts accept a different preview origin via `REVIEW_URL`. Review images stay outside the build and Git history.

The cover plays once and holds the moving poster. Use the replay stamp to restart the cover animation. The language stamp remembers the edition. Sound starts muted in every new session. After enabling sound, use the separate music stamp to mute just the loop. The hooded portrait reveals a note. Triple-click the red issue number on the cover or the language postmark within 1.2 seconds to mark Pizza Day. The content model lives in `src/profile.ts` and the exposure sheet in `src/collage/cueSheet.ts`.

- Run `node scripts/branding.mjs` against the preview to regenerate the two PNG icons and the social JPEG from the SVG and the rendered cover. Rebuild to include the results in `dist`.
- On the cover, `window.__setCollageTime(9.5)` freezes the poster. Times are in seconds from 0 through 10.
- `window.__triggerTearPreview('experience', 0.5)` exposes the middle of a page peel. Targets include `home`, `about`, `experience`, `projects` and `contact`. Repeat with the same target to inspect other progress values. Normal navigation clears the preview.
- [Treatment](docs/treatment.md) · [Review](docs/review.md) · [Asset credits](CREDITS.md)
