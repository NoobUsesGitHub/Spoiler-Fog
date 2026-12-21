# Fog Visibility

```
visible  = isAuthor || (progress exists && fogPoint(post) <= viewer.episode_order)
fogPoint = post's episode_order   // later: fog_override_order ?? episode_order
```

- No progress row for the show → fogged
- Write the comparison through one `fogPoint` expression/helper only, so fog-up changes one place
- Decide inside the SQL query, never in JS after fetching or in the UI:

```sql
-- pe = the post's episode, ve = the viewer's progress episode (LEFT JOIN)
CASE WHEN p.user_id = $viewer OR pe.episode_order <= ve.episode_order
     THEN p.body END AS body   -- ve is NULL when no progress → fogged
```

## Payload: a feed item is one or the other

```ts
type FeedPost =
  | { fogged: false; id; showId; episode: EpisodeRef; author; title?; body; createdAt }
  | { fogged: true;  id; showId; episode: EpisodeRef };   // nothing else
```

- A fogged item never carries body, title, author or a preview, not even empty strings
- Mock data (frontend-first phase) uses this same shape
