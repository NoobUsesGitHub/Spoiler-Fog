# Write-Time Checks

The server checks these before saving, every time. UI checks (disabled picker options) are only for convenience. Requests can skip the UI.

**Creating a post**

- Author = the signed-in user, never a `userId` from the body
- The episode belongs to the post's show
- The author has a progress row for that show; none → reject
- `episode.order <= author's progress order` (no posting from the future)
- `body` is not empty after trimming

**Setting progress**

- The episode belongs to the show

**On failure:** `400` with a message naming the broken rule:

```json
{ "message": "episode is past your progress" }
```
