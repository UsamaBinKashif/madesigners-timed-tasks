WITH metrics AS (
  SELECT
    c.id AS campaign_id,
    c.client_id,
    cl.name AS client_name,
    c.name AS campaign_name,
    (c.revenue / NULLIF(c.spend, 0))::NUMERIC AS roas
  FROM campaigns c
  JOIN clients cl ON cl.id = c.client_id
  WHERE c.created_at >= NOW() - INTERVAL '30 days'
),
ranked AS (
  SELECT
    *,
    ROW_NUMBER() OVER (
      PARTITION BY client_id
      ORDER BY roas DESC NULLS LAST
    ) AS rn
  FROM metrics
)
SELECT campaign_id, client_id, client_name, campaign_name, roas
FROM ranked
WHERE rn <= 5
ORDER BY client_id, rn;
