# Q3 — Top 5 campaigns by ROAS per client (30 days)

**Issue:** Need ranked ROAS per client over a rolling 30-day window, capped at five rows per client.

**Solved:** Compute ROAS in a CTE (`revenue / nullif(spend,0)`), window-rank with `PARTITION BY client_id`, filter `rn <= 5`. Schema assumed in `schema.sql`; query in `query.sql`.
