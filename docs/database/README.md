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
| `follows` | Which users follow which repos (users-repos junction table) |
| `events` | Every webhook SCat has received, one row is one delivery |
| `cats` | One cat per repo with current mood, skin and optional name |

## Design decisions

- **GitHub IDs as primary keys:** Usernames and repo names can be renamed, but GitHub's a numeric constant
  IDs never change. Names are stored as data that can be refreshed.
- **Repos come from webhooks:** `installation` and `installation_repositories`
  events create and remove repos. Users can only follow repos that are already installed.
- **Events store raw facts:** conclusions from the event data are computed with pure functions (`toMood` and `toLabel`) in the code. The payload is kept in the database so past events can be re-derived or used by new features. Payloads differ per event type, so they're stored whole as JSON, using pre-parsed `jsonb` (binary JSON) rather than regular so it stays fast to query.
- **The actor isn't a foreign key:** whoever triggered the event isn't always a SCat user, so their GitHub ID and username are stored in the event itself.
- **Duplicate-safe:** `delivery_id` is GitHub's unique ID per delivery, so a redelivered
  webhook can't create a second duplicate row.
- **Uninstalling deletes everything:** every foreign key cascades on delete. Payloads can contain private repo data, which shouldn't be kept if the user wishes to strip SCat's access to the repo.
- **Sessions aren't linked by a real FK.** This is more of a limitation. `connect-pg-simple` stores the user ID inside the `sess` JSON, which Postgres can't constrain. Due to this, sessions of a deleted user must be removed in the backend.
- **The history query is pre-indexed:** `events (repo_github_id, received_at)` keeps
  newest events for each repo, to keep lookup fast as the table grows. Otherwise Postgres would have to read all the events every single time just to list the few most recent ones.
- **The cat's default name isn't stored.** Naming the cat is optional, leaving `null` means the cat hasn't been named yet. The default name of `Cat from {repo name}`is computed in the backend.