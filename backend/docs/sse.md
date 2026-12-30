# Live updates (SSE)

SCat uses [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events). The browser opens one long-lived `GET` request, and the server never ends the response: it keeps writing messages into it whenever something changes. On the browser side, `EventSource` opens the connection, splits the stream into messages and reconnects on its own after a drop. Updates only go from the server to the browser, so SSE is sufficient (for comparison Websockets establish a two-way connection).

## Connecting

API endpoint `GET /stream` is handled in `src/controllers/sse.ts`. It is mounted after the session middleware, because the session is the only way to know whose connection it is: webhooks come from GitHub and carry no user. The handler runs once per tab:
1. **Session check.** The `requireUser` middleware runs before the handler and answers `401` if nobody is logged in.
2. **Current states.** `getCurrentStates(userGithubId)` in `src/services/db/follows.ts` reads the user's `follows` rows. This runs before the headers are sent, so a database error can still be answered with a proper error status instead of an empty `200` stream.
3. **Headers.** `Content-Type: text/event-stream`, `Cache-Control: no-cache` and `Connection: keep-alive`, then `res.flushHeaders()`, so `EventSource` opens right away, even for a user who follows no repos.
4. **Initial states.** One `state` message per followed repo, written only to this tab with `sendToClient`. A reconnecting tab gets the current states again this way, so nothing lasting is lost during a disconnect.
5. **Registration.** `connectClient(userGithubId, res)` adds the connection to the registry, so webhooks can reach it.
6. **Heartbeat.** `heartbeat(res, 25000)` starts this connection's timer.

The handler then returns without ending the response, which keeps the connection open. When the tab closes, the `close` handler calls `disconnectClient` and clears the heartbeat timer.

## Messages

Every message is an event name and a JSON payload, ended by a blank line:

```
event: state
data: {"repoGithubId":1502435141,"state":"sick","label":"CI fail on CI at main in SCat","receivedAt":"2026-12-26T14:32:10.123Z"}

```

There are two events. The frontend registers one `EventSource` listener per name and `JSON.parse`s `event.data`.

| Event | Payload | Sent... |
|---|---|---|
| `state` | `repoGithubId`, `state` (`CatState`), `label` (string or `null`), `receivedAt` | On connect, once per followed repo. Live, when `recomputeState` reports a change. |
| `reaction` | `repoGithubId`, `reaction` (`CatReaction` or `null`), `label` (string or `null`), `receivedAt` | When an event gives the viewer a reaction or a label. A `null` reaction with a label is a label-only message, such as for your own push. |

`receivedAt` is the event's `received_at` from the database, returned by `addEvent`, so live messages and stored events show the same time. For a `state`, it is the time the state began: `setState` only writes when the state changes, so later events don't move it.

### Labels

A state's label stays as long as the state lasts. A reaction's label is shown once, with the reaction. To avoid showing one label twice:
- **A non-neutral state takes the label.** The `state` message carries it, it is stored in `follows.mood_label`, and the reaction message doesn't repeat it. A CI failure gives one `state` message with the label and no reaction message.
- **`neutral` never carries a label.** The label goes to the reaction instead. A merge that also resolves your pending review sends `neutral` without a label and `celebrate` with the merge label.

The neutral rule is applied in `recomputeState`, before the state is stored. The webhook loop only clears the label for the reaction when the state took it.

## The registry

`src/services/sse.ts` keeps the open connections in memory, in a module-level `Map` from user GitHub ID to a `Set` of that user's connections (Express `Response` objects). One user can have several tabs open, and all of them get the same messages. The `Map` itself isn't exported; the rest of the code uses these functions:

| Function | Job |
|---|---|
| `connectClient(userId, res)` | Adds a connection, creating the user's `Set` on their first tab. Returns the user's number of open tabs. |
| `disconnectClient(userId, res)` | Removes a connection, and the user's entry once their last tab closes. Returns the remaining number. |
| `sendToClient(res, event, payload)` | Formats one message and writes it to one connection. The only place that knows the SSE format. |
| `sendToUser(userId, event, payload)` | Sends to all of a user's open tabs. Does nothing if the user has none. |
| `heartbeat(res, delay)` | Starts a heartbeat timer for one connection and returns its ID. |

The webhook handler only knows user IDs (the repo's followers), so it calls `sendToUser`. The stream handler holds the one new connection, so the initial states use `sendToClient`.

### Heartbeat

Proxies and hosting platforms may close a connection that stays quiet for too long. Every 25 seconds, each connection gets a comment line (`:heartbeat`), which `EventSource` ignores. There is one timer per connection, cleared in that connection's `close` handler.

## Testing with curl

The stream needs a logged-in session. Log in through the browser, copy the `connect.sid` cookie from DevTools, and run:

```
curl.exe -N -b "connect.sid=<value>" http://localhost:3003/stream
```

On Windows PowerShell, use `curl.exe`, because `curl` is an alias for `Invoke-WebRequest`, which waits for the response to end. `-N` turns off curl's buffering. The current states print right away, then a heartbeat every 25 seconds, and live messages as webhooks arrive.

## Known limitations

- **One server instance only.** The registry lives in one process's memory. With two instances, a webhook handled by one can't reach a tab connected to the other. Several instances would need a shared channel, such as Postgres `LISTEN`/`NOTIFY` or Redis pub/sub.
- **A restart drops every connection.** `EventSource` reconnects and gets the current states again. Reactions sent while a tab was disconnected are lost, which is accepted, since they are one-shot. Messages have no `id:`, so `Last-Event-ID` resuming isn't used.
- **A small gap on connect.** A webhook that arrives between the states query and `connectClient` isn't delivered to the new tab. The next state change or reconnect fixes it.
- **A state can lack its cause's label.** The label comes from the event that triggered the recompute. If a state changes because of an event without a label (for example `sick` → `curious_request` after a green run), the `state` message has `label: null`, even though an earlier review request caused it. The same applies to the time.
- **New follows have no label or time.** A newly followed repo has `null` in `mood_label` and `mood_received_at` until its state next changes, even if it starts as `sick` or `curious_request` (see [follows.md](follows.md)).
