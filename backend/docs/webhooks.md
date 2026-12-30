# Webhooks

## Overview

In order for GitHub to be able to send activity info to SCat, we need a webhook between them. When an event happens in a repository, GitHub sends it as a POST request to the API endpoint `/webhooks`. To make sure the incoming info is unmodified and only comes from GitHub, every request is signed, and SCat checks the signature before trusting the event (see [Signature verification](#signature-verification)).

Receiving, verifying and dispatching webhooks is handled by the [`@octokit/webhooks`](https://github.com/octokit/webhooks.js) library. Its middleware is set up in `src/controllers/webhooks.ts` and mounted in `src/app.ts`.

## Implementation history

In the beginning I wrote the webhook plumbing myself: an Express route that read the body as a raw Buffer, computed the HMAC-SHA256 signature with Node's `crypto` module, compared it to the request header with `timingSafeEqual()`, and then had to narrow the event header and parse the JSON body by hand (see commit `1710fe9`).

It worked, but every new event the cat should react to would have needed its own payload validation (for example a zod schema), plus another section in a growing `switch` over event names and actions. So I switched to `@octokit/webhooks` for its simplicity, ease of use, and functionality:
- Signature verification is built in and works the same way as my original implementation (raw body, HMAC-SHA256, length check + `timingSafeEqual()`).
- Handlers subscribe to specific events and actions, for example `pull_request.closed`, so no hand-written dispatching is needed.
- Every payload is fully typed from GitHub's official OpenAPI spec, so fields autocomplete and mistakes are caught at compile time instead of at runtime.
- Adding a new event needs no extra parsing or validation code (see [Adding a new event](#adding-a-new-event)).

Writing it from scratch first was still worthwhile, since it's the reason the [Signature verification](#signature-verification) section below can explain what the library does under the hood.

## Development setup

For development purposes SCat uses the smee.io client as a relay, which gives a public URL to your device (in production the backend would be deployed with a public HTTPS URL, no relay needed). Running the server and client on your device with `npm run dev` and `npm run smee` opens a connection which GitHub can reach. When an event arrives, smee takes that event and sends it as a normal POST to `/webhooks` on your local server.

Webhooks need the following variables in `backend/.env`. The server refuses to start if any variable listed in `backend/.env.example` is missing:
- `PORT`: the port the server listens on
- `SMEE_URL`: your smee.io channel URL, used by the smee client
- `WEBHOOK_SECRET`: the same secret that is entered in GitHub's webhook settings

## Setting up the webhook in GitHub

In the repository, go to **Settings → Webhooks → Add webhook** and fill in:
- **Payload URL:** the smee channel URL, same string as `SMEE_URL` in `.env`. In production, this is the deployed backend's public URL followed by `/webhooks`.
- **Content type:** `application/json`. The default is `application/x-www-form-urlencoded`, which the middleware rejects, so every delivery would get a `415 Unsupported Media Type`.
- **Secret:** same string as `WEBHOOK_SECRET` in `.env`. Required: the middleware rejects any delivery without a signature.
- **Events:** "Let me select individual events", and tick the ones in [Handling events](#handling-events).
- **Active:** checked.

Once the webhook is saved, GitHub sends a `ping` event, which we can conveniently use to check that everything is connected.

## Handling events

GitHub groups activity into events (sent in the `X-GitHub-Event` header), and most events have an `action` field in the body. Octokit lets handlers subscribe to either `event` or `event.action`.

All handled events share one `webhooks.on([...])` handler in `src/controllers/webhooks.ts`:
1. The event is stored in the database (see [Storing events](#storing-events)). A redelivery stops here.
2. All repo followers are looked up from the database (`getFollowers`).
3. `webhookFilter` decides once whether the event matters, and the result is kept as `relevant`.
4. For each follower, the *viewer*:
    - **`toLabel(event, viewerId)`** returns the text shown to that user, or `null`. It runs first, because both the state and the reaction may need it.
    - **On a `workflow_run`, `pull_request` or `pull_request_review`,** `recomputeState` works out the follower's lasting state from the stored events and saves it to their `follows` row, together with its label and `received_at` (see [When a state ends](moods.md#when-a-state-ends)). If the state changed, a `state` message is sent over SSE, and a label it took isn't repeated by the reaction. This runs before the filter takes effect, because the filter drops events that end states: a successful run ends `sick`, and a PR closed without merging ends `curious_request`.
    - **If the event isn't `relevant`,** the loop moves on to the next follower.
    - **`toReaction(event, viewerId)`** returns the one-shot reaction, or `null`. If there is a reaction or a label left, a `reaction` message is sent over SSE.

What each event means for each viewer (states, reactions, priority, and when a state ends) is described in [moods.md](moods.md).

`toReaction` relies on the filter having run first. For example, it returns `celebrate` for any closed PR, because unmerged ones never reach it.

States, reactions and labels are sent to each user's open browser tabs over SSE. The message formats and the label rules are described in [sse.md](sse.md).

| Trigger | Event | Condition in `webhookFilter` |
|---|---|---|
| Push | `push` | The push is to a branch (not a tag), has at least one commit, and isn't a branch deletion |
| New PR | `pull_request.opened` | — |
| Review requested | `pull_request.review_requested` | — |
| PR merged | `pull_request.closed` | `pull_request.merged` is `true` (otherwise the PR was closed without merging) |
| CI failed | `workflow_run.completed` | `workflow_run.conclusion` is `"failure"` |
| PR reopened, review request removed, review submitted | `pull_request.reopened`, `pull_request.review_request_removed`, `pull_request_review.submitted` | — (they give no reaction or label; they only feed the recompute for `curious_request`) |

There is no separate "merge" event in GitHub. A merge is a pull request being closed with `merged: true`. Events without a registered handler (such as `ping`) and events blocked by the filter are still verified and answered with `200`.

### Adding a new event

1. Add the event name to the `GitEventName` type in `src/types/types.ts` and to the array in `webhooks.on([...])`.
2. If only some of those events matter, add the condition to `webhookFilter`.
3. Add its reaction to `toReaction` and its text to `toLabel`. If it starts or ends a state, make sure the recompute condition in the handler covers it and the state's query reads it.
4. Tick the event in GitHub's webhook settings.

## Storing events

Every handled event is stored in the `events` table before `webhookFilter` runs. The filter drops events the cat doesn't react to, such as successful workflow runs, but the mood exits still need them (a `success` on the same branch is what ends `sick`).

`addEvent` in `src/services/db/events.ts` does two queries:
1. **Upserts the event's repo.** `events.repo_github_id` is a foreign key to `repos`. The repo normally already exists from the installation events, so this usually changes nothing. It covers a missed `installation_repositories` delivery and keeps `full_name` current after a rename.
2. **Inserts the event with `ON CONFLICT (delivery_id) DO NOTHING`.** `delivery_id` is the `X-GitHub-Delivery` header, which stays the same when a delivery is resent. The insert ends with `RETURNING received_at`. A duplicate inserts nothing and so returns no row, which makes `addEvent` return the new event's `received_at` or `null` for a duplicate. On `null` the handler stops, so a redelivery never triggers the cat twice. The returned time is used as `receivedAt` in the SSE messages.

Events whose payload has no `installation` field are logged and skipped. Only the GitHub App's webhook includes it, so this happens if a plain repository webhook is still active.

### When the database is down

The handler doesn't catch database errors on purpose:
1. The query throws, the middleware answers `500`, and GitHub marks the delivery as failed.
2. Once the database is back, resend the delivery by hand with **Redeliver** in **Recent Deliveries**.
3. Deduplication makes this safe: if the first attempt did store the row, the redelivery is a no-op.

GitHub doesn't retry failed deliveries automatically, so a failed event stays missing until it is resent. An automatic redelivery job is a possible later improvement.

Known limitation: if the event is stored but a later step fails (for example a follower's mood write), the redelivery is treated as a duplicate and stops before the follower loop, so that mood change is lost. This is accepted for now: once moods are worked out from the stored events, the next relevant event sets the correct mood again. The alternative is to run the event insert and the mood writes in one transaction, so a failure also rolls back the insert.

The pool in `src/utils/db.ts` sets `connectionTimeoutMillis` to 3 seconds. `pg` defaults to `0`, which waits for a connection forever: if the database stops answering, the handler would hang, the middleware would answer `202` at about 9 seconds, GitHub would record a success, and the event would be lost without any sign. With the timeout the handler fails fast and the delivery gets a `500` instead. `pool.on('error')` logs errors from idle connections, which would otherwise crash the server as an unhandled `error` event.

## Webhook middleware mounting

`createNodeMiddleware()` returns a middleware that handles everything for the path it's given (`/webhooks`) and passes all other requests on to the next middleware. That's why `app.ts` doesn't need a separate webhook router. The middleware reads the raw request body itself (see below), which is why it need to come before `express.json()`. If a body parser reads the request stream first, there's nothing left for the middleware to read.

## Signature verification

GitHub uses the HMAC-SHA256 hex encoded algorithm to make the signature hash using the webhook secret and request body, which is sent as header `X-Hub-Signature-256: sha256=<hex>` in the request. Webhook secret is a string known only to GitHub and SCat that lives in GitHub's webhook settings and `.env` respectively.

The signature verification is done as follows. The middleware does this for you for every request to `/webhooks`, before any handler runs:
1. **Checks that the request is a POST with content type `application/json`** (otherwise `404` or `415`)
2. **Checks that the required headers exist:** `X-GitHub-Event`, `X-Hub-Signature-256` and `X-GitHub-Delivery` (otherwise `400`)
    - A request without a signature can't be verified, so it's rejected before doing any hashing.
3. **Reads the body as raw bytes**
    - The body must be the unaltered original bytes of the request to get the same signature as the header after hashing. Parsing it as JSON often discards subtle formatting details, which is why hashing a re-stringified JSON body would not match. This is also why no body parser may run before the middleware.
4. **Generates a server-side hash in the same format**
    - The hash is made from the raw body and the webhook secret, prefixed with `sha256=` to match the header format. More info on how the signature is generated here: [GitHub documentation](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries)
5. **Compares it to the signature received in the request header** (otherwise `400`)
    - The comparison uses the Node.js crypto method `timingSafeEqual()` to mitigate timing attacks that the plain `===` operator would be vulnerable to. The operator `===` compares strings one character at a time and stops at the first mismatch, so a clever attacker could send many guesses and measure response times, effectively being able to work out a valid signature one character at a time, which we do not want. `timingSafeEqual()` compares every byte, so time reveals nothing.
    - Since `timingSafeEqual()` throws if two buffers differ in length, the lengths are compared first. Checking the length with a normal comparison is safe, because the length of a valid signature isn't secret: it's always `sha256=` plus 64 hex characters.
6. **Parses the JSON and runs the matching handlers** (`200` when they finish)

## Responses and troubleshooting

GitHub expects a `2xx` response within 10 seconds, otherwise the delivery is marked as failed. Failed deliveries are not retried automatically, but they can be resent by hand.

| Status | Meaning | Common cause |
|---|---|---|
| `200` | Signature is valid, handlers ran | — |
| `202` | Handlers are still running after ~9 seconds, so the middleware answers early to beat GitHub's timeout | A slow handler, or a body parser running before the middleware (see below) |
| `400` | Required header missing, or signature doesn't match | No secret is set in GitHub's webhook settings (GitHub only sends the signature header when one is set), or `WEBHOOK_SECRET` in `.env` differs from the secret in GitHub (watch for stray quotes or spaces) |
| `404` | Request to `/webhooks` wasn't a POST | Opening the URL in a browser, for example |
| `415` | Content type isn't `application/json` | The webhook's content type in GitHub is left on the default `application/x-www-form-urlencoded` |
| `500` | A handler threw an error | The database is unreachable (see [When the database is down](#when-the-database-is-down)), or a bug in the `webhooks.on(...)` handler or the functions it calls. The error is logged by `webhooks.onError()` |

Other problems:
- **No request arrives at all:** smee isn't running, the webhook's Payload URL doesn't match `SMEE_URL`, or the smee target path doesn't match the middleware's `path`.
- **Server crashes on startup with "Missing environment variable":** `.env` isn't in `backend/`, or a variable is missing from it.
- **`500` on an event for a repo whose installation isn't in the database:** storing an event upserts its repo first, and `repos.installation_github_id` is a foreign key to `installations`. If the installation row is missing (its `installation` delivery failed, or the App was installed before installation handling existed), the upsert fails and the delivery gets a `500`. Redeliver the `installation.created` delivery first (or reinstall the App), then redeliver the failed event. Deduplication by delivery ID makes redelivering safe.

The webhook's **Recent Deliveries** tab in GitHub shows every request GitHub sent and the response it got back. Check that first when something goes wrong. In the same place there is a **Redeliver** button for resending a previous request, which is useful for testing without actually having to do any git activities.
