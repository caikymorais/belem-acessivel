CREATE TABLE IF NOT EXISTS users (id uuid PRIMARY KEY, name varchar(80) NOT NULL, email varchar(254) UNIQUE NOT NULL, password_hash text NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token_hash text PRIMARY KEY, user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS places (id integer PRIMARY KEY, name text NOT NULL);
INSERT INTO places VALUES (0,'Ver-o-Peso'),(1,'Estação das Docas'),(2,'Mangal das Garças') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS reviews (id uuid PRIMARY KEY, user_id uuid NOT NULL REFERENCES users(id), place_id integer NOT NULL REFERENCES places(id), ratings jsonb NOT NULL, comment varchar(600) NOT NULL DEFAULT '', visit_date date, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS reviews_place_idx ON reviews(place_id,created_at DESC);
