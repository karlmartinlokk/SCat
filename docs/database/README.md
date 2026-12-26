# Database

SCat stores its data in PostgreSQL. The schema is defined in [`schema.dbml`](schema.dbml) and is visualized below:

![SCat database schema](schema.png)

## Tables

| Table | Description |
|---|---|
| `users` | Logged in SCat user with username and avatar |
| `sessions` | User's login sessions (both SCat and GitHub sessions), managed by `connect-pg-simple` package |
| `installations` | Accounts and their types (users or organizations) that installed the SCat GitHub App |
| `repos` | Repositories covered by an installation |
| `follows` | Which users follow which repos (users-repos junction table), with each user's current cat mood for that repo, its label and when it started |
| `events` | Every webhook SCat has received, one row is one delivery |
| `cats` | One cat per repo, shared by the whole team, with an optional name |

## Design decisions

- **GitHub IDs as primary keys:** Usernames and repo names can be renamed, but GitHub's a numeric constant
  IDs never change. Names are stored as data that can be refreshed.
- **Repos come from webhooks:** `installation` and `installation_repositories`
  events create and remove repos. Users can only follow repos that are already installed.
- **Events store raw facts:** conclusions are computed in the code: reactions and labels with pure functions (`toReaction` and `toLabel`), lasting states with queries over the stored events (`isSick` and `hasPendingReview`). The payload is kept in the database so past events can be re-derived or used by new features. Payloads differ per event type, so they're stored whole as JSON, using pre-parsed `jsonb` (binary JSON) rather than regular so it stays fast to query.
- **The actor isn't a foreign key:** whoever triggered the event isn't always a SCat user, so their GitHub ID and username are stored in the event itself.
- **Duplicate-safe:** `delivery_id` is GitHub's unique ID per delivery, so a redelivered
  webhook can't create a second duplicate row.
- **Uninstalling deletes everything:** every foreign key cascades on delete. Payloads can contain private repo data, which shouldn't be kept if the user wishes to strip SCat's access to the repo.
- **Sessions aren't linked by a real FK.** This is more of a limitation. The backend stores the user's GitHub ID as `user.githubId` inside the `sess` JSON (→ `users.github_id`), which Postgres can't constrain. Due to this, sessions of a deleted user must be removed in the backend. (The column comment in the initial migration still says `userId`; it is out of date and has no effect.)
- **The history query is pre-indexed:** `events (repo_github_id, received_at)` keeps
  newest events for each repo, to keep lookup fast as the table grows. Otherwise Postgres would have to read all the events every single time just to list the few most recent ones.
- **The mood is per user, the cat is per repo:** the same event can mean different things to different people. A review request makes the requested reviewer's cat curious, a push shouldn't warn the person who pushed. So each user's mood lives on their `follows` row, while `cats` only holds what the whole team shares, like the name.
- **The mood columns are a cache:** `mood`, `mood_label` and `mood_received_at` are worked out from `events` and written whenever the mood changes. They're kept on `follows` so a newly connected browser gets the current mood, its label and when it started with one simple read, instead of recomputing them from the events. `mood_label` is `null` for `neutral`, which never carries a label. (Added in the `follows-mood-details` migration.)
- **Followers are indexed by repo:** when a webhook arrives, SCat looks up everyone who follows that repo. The primary key `(user_github_id, repo_github_id)` can't serve that lookup because it starts with the user, so `follows (repo_github_id)` has its own index.
- **The cat's default name isn't stored.** Naming the cat is optional, leaving `null` means the cat hasn't been named yet. The default name of `Cat from {repo name}` is computed in the frontend.