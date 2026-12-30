# SCat: Source Control Cat

A pixel-art cat that keeps an eye on your team's repos, so you don't have to.

> **Status: still a kitten (work in progress)**. It can already hear GitHub knocking (webhooks are received and verified), knows which mood each event means for each teammate, and remembers what happened and who follows which repo. It just hasn't made it onto your screen yet. See [Roadmap](#roadmap)

*Despite the name, please don't shoo the cat :p*

<p align="left">
  <img src="docs/images/scat-demo.gif" alt="SCat idling, poking a PR bubble, celebrating a merge, getting sick and falling asleep" width="366">
</p>

## The idea

Most GitHub notifications end up in an inbox nobody reads. SCat puts them on a small cat that sits in the corner of your screen and notifies you immediately:

| What happens on GitHub | What the cat does |
|---|---|
| A teammate pushes to a branch you track | Watches it fly by: *"{name} pushed to {branch}"* ✈️ |
| A new PR is opened | The cat gets curious 🐾 |
| Your review is requested on a PR | A PR bubble pops up and the cat gets super curious 👀 |
| A PR gets merged | Happy little celebration 🎉 |
| CI fails | Gets sick, and perks back up once it passes again 🤒 |
| Nothing happens for a while | Curls up for a nap 💤 |

The desktop version will also react to your own local work. Commits you haven't pushed yet pile up as a stack of papers next to the cat, and when you push, the cat sends them off.

## Under the fur...

1. GitHub sends a webhook to the backend for every event in a watched repo.
2. The backend checks the request's HMAC-SHA256 signature, so it only trusts events that really came from GitHub ([details](backend/docs/webhooks.md)).
3. Every event is stored. Then, for each follower of the repo, pure rule functions work out what the event means for that person: a one-time reaction (a teammate's push makes the cat watch) or a lasting state (your review is requested). The same event can mean different things to different people.
4. Lasting states that depend on history, like `sick`, are worked out from the stored events, so the cat stays sick until every branch you broke is green again ([details](backend/docs/moods.md)).
5. Reactions and state changes are pushed to the frontend over Server-Sent Events, and the cat plays the matching animation.

The cat first runs in a floating browser window (Document Picture-in-Picture, Chrome/Edge). Later in v2 it becomes a transparent, always-on-top lightweight desktop app built with Tauri.

## Tech stack

- **Backend:** TypeScript, Node.js, Express 5, Vitest
- **Frontend (in progress):** React + TypeScript, Vite
- **Database:** PostgreSQL 18 (Docker Compose locally), SQL migrations with node-pg-migrate
- **Desktop (planned for v2):** Tauri
- **Sprites:** a dependency-free Python script. Each frame is a grid of palette characters that gets exported to sprite sheets and a JSON atlas.

## Repo layout

```
backend/                 Express API (TypeScript)
  src/controllers/       route handlers (health, webhooks, auth, user, SSE)
  src/middleware/        login and GitHub token checks
  src/mood/              pure rules: event filter, event → mood, event → label
  src/services/          GitHub API calls
  src/utils/config.ts    env var loading and validation
  src/utils/db.ts        Postgres connection pool
  migrations/            SQL schema migrations (node-pg-migrate)
  tests/                 Vitest tests
  docs/                  backend docs (webhooks, signature verification)
  smee.mjs               dev relay: forwards GitHub webhooks to localhost
docs/database/           database schema and design decisions
docker-compose.yml       local PostgreSQL
frontend/                React app (TypeScript, Vite)
  public/sprites/        exported sprite sheets + atlas.json
sprite-tools/            sprite source (scat_sprites.py) and preview page
```

## Running locally

Requires Node.js, Docker, a GitHub repo you can add a webhook to, and a GitHub App for logging in.

Start the database from the repo root. It runs in the background on port 5433:

```bash
docker compose up -d
```

Then set up the backend:

```bash
cd backend
npm install
cp .env.example .env
```

Then fill in the empty values in `backend/.env`. The server won't start if any of them is missing:

| Variable | Value |
|---|---|
| `SMEE_URL` | your [smee.io](https://smee.io) channel URL |
| `WEBHOOK_SECRET` | the same secret as in GitHub's webhook settings |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | from your GitHub App's settings |
| `SESSION_SECRET` | any long random string |

`GITHUB_CALLBACK_URL` has to match the callback URL in your GitHub App's settings. `DATABASE_URL` can keep its default value, which points at the Compose database.

Create the tables (run again whenever a new migration is added):

```bash
npm run migrate up
```

Then run these in `backend/`, each in its own terminal:

```bash
npm run dev     # API with hot reload
npm run smee    # forwards GitHub webhooks to localhost
```

And the frontend in a third:

```bash
cd frontend
npm install
npm run dev
```

To run the backend tests, use `npm test` in `backend/`.

Setting up the webhook on GitHub, and what each response code means, are covered in [backend/docs/webhooks.md](backend/docs/webhooks.md).

## Roadmap

v1
- [x] TypeScript backend with health check
- [x] Webhook endpoint with signature verification
- [x] Sprite set and export pipeline
- [x] Mood rules (event → cat state) with tests
- [x] GitHub login
- [x] PostgreSQL schema and migrations
- [x] Storing users, sessions, events and followed repos
- [x] Per-user moods (your review, not your own pushes)
- [x] Following and unfollowing repos
- [x] Live updates to the frontend over SSE
- [ ] React dashboard and repo selection screen
- [ ] Floating Picture-in-Picture mode (MVP target, January 2027)

v2 (spring 2027)
- [ ] Tauri desktop pet with local git states
- [ ] More cat customizations and animations
- [ ] Passive on-screen wandering and playing

## Credits

Designed and built by Karl-Martin Lokk. **All application code is hand-written**; AI has been used as a mentor for planning, learning, critique and for generating the sprite art from my designs.

## License

[MIT](LICENSE)
