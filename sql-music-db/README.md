# Music Streaming Platform Database

A relational database for a music streaming service, built for INFO 330 (Databases and Data Modeling) at the University of Washington, Spring 2026. SQL Server (T-SQL).

## Files

| File | What it is |
|---|---|
| `schema.sql` | 11 `CREATE TABLE` statements: artists, albums, tracks, users, subscriptions, playlists, stream sessions, recommendations, and three join tables |
| `queries.sql` | Two business queries I wrote |
| `er-diagram.png` | The ER diagram |

## Who wrote what

- **Schema:** co-designed by our team of 3, from ER diagram to `CREATE TABLE`.
- **Queries in `queries.sql`:** written by me. The project's other queries were written by teammates and are not included here.

## Design highlights

- Primary and foreign keys on every table.
- Composite primary keys for the many-to-many relationships: `Playlist_Track (playlist_id, track_id)`, `User_Follows_Artist (user_id, artist_id)`, `Saved_Album (user_id, album_id)`.
- `CHECK` constraints for valid data: track duration must be positive, and stream completion must be between 0 and 100 percent.
- `UNIQUE` on user email, and one subscription per user (`Subscription.user_id UNIQUE`).

## The queries

**1. Re-engagement list.** Finds users who follow an artist but have not streamed any of that artist's tracks in the last 60 days. It joins 5 tables and uses a correlated `NOT EXISTS` subquery: for each follower, the subquery checks whether a recent stream of that artist exists, and the outer query keeps only followers with none.

**2. Subscription revenue by tier.** Counts active subscriptions and sums their monthly price per tier, using `GROUP BY`, `COUNT` and `SUM`.

## What I would improve

- **Money stored as `FLOAT`.** `monthly_price` should be `DECIMAL(10,2)`. `FLOAT` can introduce rounding errors in currency sums.
- **The revenue query does not measure Q1 revenue.** It sums subscriptions that are active today and started by March 31. A subscription cancelled in February is missed, because the schema keeps no subscription or payment history. A `Payment` or `Subscription_History` table with dates would make the question answerable.
- **The re-engagement query depends on the run date** (`GETDATE()`). Passing the reference date as a parameter would make results reproducible and testable.
- **Performance at scale.** An index on `Stream_session (user_id, start_time)` would help the `NOT EXISTS` check on large stream tables.
