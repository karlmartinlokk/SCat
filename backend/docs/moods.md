# Moods

How SCat turns a GitHub event into what each user's cat does. For how events arrive, get stored and reach this logic, see [webhooks.md](webhooks.md).

## One event, a result per follower

Every handled event is evaluated once for each follower of the repo, the *viewer*. The same event gives different results for different followers: when user 1 pushes, every other follower gets the `watch` reaction, while user 1 gets only a label.

There is no "current user" here. Webhooks come from GitHub, not from a logged-in browser, so the server works out who is affected. Users are compared by GitHub ID, not login, because logins can change.

## States and reactions

The two kinds of mood are typed separately in `src/types/types.ts`, so a reaction can't be written to the database:
- **States** (`CatState`: `sick`, `curious_request`, `neutral`) are the cat's lasting mood, stored per user per repo in `follows.mood`. A state stays until its cause is fixed.
- **Reactions** (`CatReaction`: `watch`, `curious_generic`, `celebrate`) play once on top of the current state, then the cat returns to that state. A sick cat still plays `watch` when someone pushes, then looks sick again. Reactions are never stored.

The two are worked out in different places:
- **Reactions** come from `toReaction(event, viewerId)` in `src/mood/mood.ts`, a pure function of the event. It returns a `CatReaction` or `null`. `null` means no reaction for that viewer, though they may still get a label from `toLabel`.
- **States** come from `recomputeState(viewerId, repoGithubId, label, receivedAt)` in `src/services/catState.ts`, which queries the stored events (see [When a state ends](#when-a-state-ends)). `toReaction` never returns a state.

## Event → mood

| Event | What the viewer gets | Why |
|---|---|---|
| Someone else pushes | `watch` reaction | Reminds you to pull before committing |
| Someone else opens a PR | `curious_generic` reaction | Something new to look at |
| Your review is requested | `curious_request` state, from the recompute | Waits for you to act |
| Someone else's review is requested | `curious_generic` reaction | Worth knowing, not your job |
| PR merged | `celebrate` reaction, for every follower | The cat is the team's cat, so everyone celebrates |
| CI fails on a run you started | `sick` state, from the recompute | Only for the run's `workflow_run.actor`, the person who pushed or opened the PR |
| Your own push, PR or review request | Label only | You already know what you did |

For CI, `workflow_run.actor` is used rather than `sender`. `sender` is whoever triggered this particular run, which is the person who clicked **Re-run**, so a teammate re-running your failed workflow would otherwise become sick for your code.

## Priority

When several states apply, the highest one is shown: `sick` > `curious_request` > `neutral`. `prioritizeState(isSick, hasPendingReview)` in `src/mood/mood.ts` encodes this; the order of its `if`s is the priority.

A state with several causes stays until every cause is fixed. Failing on two branches keeps the cat sick until both are green; two pending reviews keep it curious until both are done.

## When a state ends

States are worked out from the stored events rather than switched on or off by a single event. On a relevant event, the server asks each follower's questions again ("is this user still sick?", "do they still have a pending review?") and stores the result of `prioritizeState`. That is why one fixed branch doesn't cure a second broken one, and why a fixed failure doesn't hide a pending review.

On every `workflow_run`, `pull_request` and `pull_request_review` event, the webhook handler calls `recomputeState(viewerId, repoGithubId, label, receivedAt)` for each follower. It asks `isSick` and `hasPendingReview`, picks the state with `prioritizeState`, and saves it with `setState`, together with the event's label (`null` for `neutral`, which never carries one) and `received_at`. `setState` only touches the row when the state actually differs, so the stored label and time stay those of the event that started the state. `recomputeState` returns `{ state, stateLabel }` when the state changed and `{ state: null, stateLabel: null }` when it didn't. The webhook handler sends a change to the browser; see [sse.md](sse.md). The recompute runs before `webhookFilter` takes effect, because the filter drops events that end states, such as successful runs and PRs closed without merging.

### `sick`

`isSick(viewerId, repoGithubId)` in `src/services/db/events.ts` returns `true` if the user has a failed run that nothing has fixed yet. In words: is there a `workflow_run` with conclusion `failure` whose actor is this user, with no later `success` on the **same branch** and the **same workflow**?
- The success can come from anyone, so a teammate fixing your branch cures you.
- A teammate's later failure on your still-red branch doesn't cure you: you stay sick until the branch goes green.
- A success on branch A doesn't cure a failure on branch B, and a passing lint workflow doesn't cure failing tests.
- A branch that has never had a success counts as unfixed.

Only the conclusions `failure` and `success` are considered. Runs that end as `timed_out`, `cancelled` or anything else are ignored in both directions: they neither make the cat sick nor cure it. `webhookFilter` makes the same choice.

### `curious_request`

`hasPendingReview(viewerId, repoGithubId)` in `src/services/db/events.ts` returns `true` if someone is still waiting for the user's review. In words: is there a `pull_request.review_requested` for this user, with no later review submitted by them (`pull_request_review.submitted`) and no later removal of their request (`pull_request.review_request_removed`) on the **same PR**, while that PR is **currently open**?
- Any submitted review counts, whether it approves, requests changes or only comments.
- Being asked again after reviewing makes the request pending again, because the new request is newer than the review.
- "Currently open" means the PR's latest `closed`/`reopened` event isn't `closed`. A PR that was never closed counts as open. GitHub keeps requested reviewers when a PR is closed, so closing hides the request and reopening brings it back. A merged PR can't be reopened, so merging ends it for good.
- PRs are matched by `pull_request.number`, which sits at the same path in `pull_request` and `pull_request_review` payloads, together with the repo, because PR numbers are only unique within a repo.
- Only requests to the user personally count. A request to a team the user belongs to has `requested_team` instead of `requested_reviewer` and doesn't make the cat curious.
