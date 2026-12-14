# Wild Waters frontend

The web app for Wild Waters: a map of England's designated bathing waters with their water quality ratings and pollution risk forecasts, plus swimmers' comments and resources on swimming safely.

- **Next.js 16** (App Router, Turbopack, Cache Components) and **React 19**
- **Tailwind CSS 4** and **Headless UI 2**, with Heroicons
- **Leaflet** and react-leaflet for the maps, with OpenStreetMap tiles
- **Bun** for packages and tests (happy-dom and Testing Library)

## Getting started

You need Bun 1.4 or later and Node.js 20.9 or later, since Next.js runs on Node. The repository's devcontainer has both.

```sh
cd frontend
bun install
bun run dev
```

Then open http://localhost:3000. Start the API as well (see `../api`); the frontend expects it at http://localhost:8000, where `fastapi dev` serves it by default. To use another address, copy `.env.example` to `.env.local` and set `API_URL`.

| Script                  | What it does                                    |
| ----------------------- | ----------------------------------------------- |
| `bun run dev`           | Development server with hot reloading           |
| `bun run build`         | Production build                                |
| `bun run start`         | Serves the production build                     |
| `bun run lint`          | ESLint                                          |
| `bun run typecheck`     | Generates the route types, then runs TypeScript |
| `bun run test`          | All tests                                       |
| `bun run test:coverage` | All tests, failing below 90% line or function coverage |

## Running with Docker

The `Dockerfile` follows the same pattern as the API's: a builder stage that installs the packages and runs `bun run build`, then a slim production stage that runs as a non-root user (UID 1000). The production stage holds only Node.js and the self-contained server Next.js builds with `output: "standalone"` (set in `next.config.ts`). It doesn't include Bun or the full `node_modules`.

From the repository root:

```sh
docker build -t water-wise-frontend frontend
docker run --rm -p 3000:3000 -e API_URL=http://host.docker.internal:8000 water-wise-frontend
```

Then open http://localhost:3000.

The build doesn't need the API. At runtime, set `API_URL` to an address the container can reach. Inside the container, `localhost` is the container itself, so the default `http://localhost:8000` won't reach an API running elsewhere:

- **API on your machine:** use `http://host.docker.internal:8000`. On Linux, also pass `--add-host=host.docker.internal:host-gateway`.
- **API in its own container:** put both containers on one Docker network and use the API container's name:

  ```sh
  docker network create water-wise
  docker build -t water-wise-api api
  docker run --rm -d --name api --network water-wise water-wise-api
  docker run --rm -p 3000:3000 --network water-wise -e API_URL=http://api:8000 water-wise-frontend
  ```

The image listens on port 3000; set `PORT` to change it. `.env` files are left out of the image by `.dockerignore`, so pass settings with `-e`.

## How it talks to the API

`API_URL` is read at runtime, so one build can point at any backend.

- **From the browser:** the browser only ever calls this app. Requests to `/api/*` go through `src/proxy.ts`, which forwards them to `API_URL` with the same path and query string. The API needs no CORS setup, and its address stays private.
- **From the server:** server components call `API_URL` directly. For example, the bathing water page uses `src/lib/bathing-waters.ts`.

All API calls live in `src/lib/api.ts`, which converts the API's snake_case fields to the app's types in `src/lib/types.ts`.

| Endpoint                                     | Used for                     | Status                   |
| -------------------------------------------- | ---------------------------- | ------------------------ |
| `GET /api/v1/bathing-water`                  | The map and the detail pages | Served by the API        |
| `GET /api/v1/bathing-water/{id}/comments`    | Listing a site's comments    | **Not in the API yet**   |
| `POST /api/v1/bathing-water/{id}/comments`   | Posting a comment            | **Not in the API yet**   |

Until the comments endpoints exist, the comments section shows an error, and the rest of the app works. The frontend expects comments as `{ id, content, author, created_at }` and posts `{ content, author }`. It accepts any 2xx response to the POST, then fetches the list again.

## Pages

- `/`: the map, with search, rating filters, headline numbers and a guide to the ratings
- `/bathing-waters/[id]`: a site's rating, pollution forecast, location and comments
- `/resources`: articles, podcasts and talks on swimming safely

The old `/bathingwater/:id` links redirect to `/bathing-waters/:id`.

A pollution forecast only counts until it expires. Out of season the latest one can be months old, so an expired forecast is shown as "No risk forecast", with the time it ended.

## Project structure

```
src/
  app/          routes, with their loading, error and not-found states
  components/   UI components; the client ones start with "use client"
  lib/          API client, types, and rating and date helpers
  proxy.ts      forwards /api/* to the API
test/           tests, laid out like src/, plus their setup, fixtures and helpers
```

Leaflet needs `window` as soon as it's imported, so the maps are loaded through `next/dynamic` with `ssr: false` (`src/components/map-loaders.tsx`).

This version of Next.js differs from older ones. For example, middleware is now `proxy.ts`, and `error.tsx` receives `retry` instead of `reset`. With Cache Components on, uncached data and the current time must be read inside `<Suspense>` or after other uncached data. The docs for the installed version are in `node_modules/next/dist/docs`.

## Tests

Tests live in `test/`, laid out like `src/`: for example, `src/lib/api.ts` is tested by `test/lib/api.test.ts`. They import the code they test through the `@/` alias, and the helpers at the top level of `test/` by relative paths. `test/happydom.ts` and `test/setup.ts` are preloaded through `bunfig.toml`.

`bun run test:coverage` fails if line or function coverage drops below 90% (`coverageThreshold` in `bunfig.toml`).

- `mockApi()` and `mockFetch()` in `test/fetch.ts` fake the API in its own format. `fetch` is restored after each test.
- `test/setup.ts` mocks `next/navigation`. Set the current path or check `router.push` calls through `navigation` in `test/navigation.ts`.
- To fix the current time, call `setSystemTime()` from `bun:test`. It's reset after each test.
- To wait for something, use `waitUntil(() => condition)` from `test/wait.ts` rather than `waitFor(() => expect(element)…)`. When an element assertion fails, Bun prints the element, and inside `waitFor` that happens on every retry, which can take seconds.
- `test/happydom.ts` puts `AsyncLocalStorage` on `globalThis`, because importing `next/server` patches `console` in a way that needs it.
