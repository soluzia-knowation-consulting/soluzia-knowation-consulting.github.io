-- Tabla de envíos del formulario de contacto de soluzia.com.co.
-- Ejecutar en Cloudflare: dashboard D1 -> Console (pega y Run), o
-- npx wrangler d1 execute soluzia-contacto --file=schema.sql --remote

CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  country TEXT,
  message TEXT NOT NULL,
  locale TEXT,
  ip TEXT,
  user_agent TEXT,
  created_at_co TEXT,
  products TEXT,
  consent INTEGER,
  marketing_optin INTEGER
);

CREATE INDEX IF NOT EXISTS idx_submissions_created ON submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions(ip, created_at);
