CREATE TABLE clients (
  id         BIGSERIAL PRIMARY KEY,
  name       TEXT NOT NULL
);

CREATE TABLE campaigns (
  id         BIGSERIAL PRIMARY KEY,
  client_id  BIGINT NOT NULL REFERENCES clients (id),
  name       TEXT NOT NULL,
  spend      NUMERIC(14, 2) NOT NULL DEFAULT 0,
  revenue    NUMERIC(14, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
