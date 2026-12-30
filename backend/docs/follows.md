# Following repos

The user can pick which repos they follow. Each followed repo is one row in `follows`, which also holds the user's current mood for that repo (see [moods.md](moods.md)). The routes are in `src/controllers/user.ts`, mounted at `/user`.

| Route | Job | Needs a GitHub token? |
|---|---|---|
| `GET /user/repos` | Lists the repos the user can follow | Yes |
| `GET /user/follows` | Lists the user's follows with their current moods | No |
| `PUT /user/follows/:id` | Follows a repo | Yes |
| `DELETE /user/follows/:id` | Unfollows a repo | No |


## Session and token checks

Two middlewares in `src/middleware/` guard the routes:
- **`requireUser`** runs before every `/user` route and before `/stream`. Without a logged-in user, it answers `401 Not logged in`.
- **`requireToken`** runs only on the two routes that call GitHub. If the user's GitHub token is missing or has expired, it answers `401 Token expired`.

The session can outlive the token. The routes that only use SCat's own database skip the token check, so the dashboard and unfollowing keep working after the token expires. As of now, there is no token refresh, so the user has to log in again to list or follow repos.

## Allowed follows

The user can follow a repo only if SCat is installed on it and GitHub says the user can access it. The database can't answer this, because nothing in it links users to installations, so `getUserRepos` in `src/services/github.ts` asks GitHub with the user's own token:
1. `GET /user/installations` lists the SCat installations the user can access. These can belong to other accounts, such as a teammate who installed SCat on a shared repo.
2. `GET /user/installations/{installation_id}/repositories` lists the repos in one installation that this user can access. It is called for all installations at the same time, and each call is paginated to keep the response quick.

`GET /user/repos` returns the result grouped by installation:

```json
[
  {
    "installation": { "githubId": 12345678, "accountName": "kittycat", "accountType": "User" },
    "repos": [{ "githubId": 1296269, "fullName": "kittycat/Ball-of-Yarn" }]
  }
]
```

## Following a repo

`PUT /user/follows/:id` does the following:
1. **Checks the ID.** Anything that isn't a whole number gets `400`.
2. **Checks access.** The repo has to be in the user's `getUserRepos` list, otherwise the answer is `403`. Hiding other repos in the frontend isn't enough: without this check, anyone could follow a private repo by its ID and see its activity.
3. **Saves the installation and the repo** with `createInstallation`. They normally exist already, but may be missing if a webhook was missed. The data comes from GitHub's response, never from the client.
4. **Adds the follow.** If it already exists, nothing changes.
5. **Works out the mood** with `recomputeState`. Events are stored for every installed repo, followed or not, so a new follow can start as `sick` or `curious_request`.
6. **Returns the follow**, read back from the database. The return value of `recomputeState` can't be used for this, because its `null` only means that the state didn't change.

Following a repo is a `PUT` and not a `POST` request because following is idempotent, meaning that following again will just have the same end outcome of the repo being followed by the user. Using `POST` could result in duplicates, which need additional handling.

The response has the same shape as one item of `GET /user/follows`:

```json
{
  "repoGithubId": 1296269,
  "fullName": "kittycat/Ball-of-Yarn",
  "mood": "neutral",
  "moodLabel": null,
  "moodReceivedAt": null
}
```

`DELETE /user/follows/:id` answers `204` regardless of whether the user was following the repo, and `400` for an invalid ID.

## Known limitations

- **Access is only checked when following.** A user who later loses access to a repo on GitHub keeps their follow and its updates until they unfollow it.
- **A new follow has no label or time.** If it starts as `sick` or `curious_request`, `moodLabel` and `moodReceivedAt` are `null`, because no single event triggered the recompute.
- **A failed GitHub request gives a `500`.** This includes a token that was revoked before it expired.
