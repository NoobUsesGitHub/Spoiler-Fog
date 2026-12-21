# Episode Order

Compare episodes only by `order` (running number across the whole show; S1 has 7 eps → S2E3 = 10).

```ts
// ✅
post.episode.order <= progress.episode.order
// ❌
post.season < me.season || (post.season === me.season && post.number <= me.number)
```

- DB: posts and user_progress store `episode_id`; `episode_order` comes from joining `episodes`. Never compare across shows
- Frontend shape:

```ts
type EpisodeRef = { id: number; seasonNumber: number; episodeNumber: number; order: number };
```

- No episode `title` in EpisodeRef: a title can itself be a spoiler
- Display as `S2E5` (no padding) via one `formatEpisode()` helper in `src/utils/`; never build the label inline
- "Next episode" = the episode with `order + 1` in the same show, not `episodeNumber + 1`
