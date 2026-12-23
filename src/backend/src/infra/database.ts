import { DatabaseSync } from 'node:sqlite'

export function openDatabase(path: string): DatabaseSync {
  const db = new DatabaseSync(path)
  db.exec(`
    PRAGMA busy_timeout=3000;
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS decisions (
      id INTEGER PRIMARY KEY, value TEXT NOT NULL,
      device TEXT GENERATED ALWAYS AS (json_extract(value,'$.deviceId')),
      result TEXT GENERATED ALWAYS AS (json_extract(value,'$.result')),
      expected TEXT GENERATED ALWAYS AS (json_extract(value,'$.expected')),
      baseline TEXT GENERATED ALWAYS AS (json_extract(value,'$.baseline'))
    );
    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY REFERENCES decisions(id), deviceId TEXT, runId TEXT,
      timestamp TEXT, observed INTEGER, acknowledged INTEGER DEFAULT 0, UNIQUE(deviceId,runId)
    );
    CREATE TABLE IF NOT EXISTS audit (
      id INTEGER PRIMARY KEY, timestamp TEXT, deviceId TEXT, actor TEXT, before TEXT, after TEXT
    );
    CREATE TABLE IF NOT EXISTS runs (
      id TEXT PRIMARY KEY, startedAt TEXT NOT NULL, completedAt TEXT, status TEXT NOT NULL,
      scenarios TEXT NOT NULL, decisionCount INTEGER DEFAULT 0, failureType TEXT
    );
    CREATE TABLE IF NOT EXISTS alert_evidence (
      alertId INTEGER NOT NULL REFERENCES alerts(id),
      decisionId INTEGER NOT NULL REFERENCES decisions(id),
      PRIMARY KEY(alertId,decisionId)
    );
    CREATE TABLE IF NOT EXISTS run_metrics (
      runId TEXT PRIMARY KEY REFERENCES runs(id), value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS run_inputs (
      runId TEXT PRIMARY KEY REFERENCES runs(id), value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS run_owners (
      runId TEXT PRIMARY KEY REFERENCES runs(id), owner TEXT NOT NULL, pid INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS failed_exchanges (
      runId TEXT PRIMARY KEY REFERENCES runs(id), events TEXT NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS message_identity ON decisions(
      json_extract(value,'$.runId'), device, json_extract(value,'$.sequence')
    ) WHERE result='allow' AND json_extract(value,'$.action')='publish';
    CREATE INDEX IF NOT EXISTS allowed_publishes ON decisions(device,id)
      WHERE result='allow' AND json_extract(value,'$.action')='publish';
    CREATE INDEX IF NOT EXISTS run_decisions ON decisions(json_extract(value,'$.runId'),id);
  `)
  return db
}

export const summary = `SELECT
  count(*) FILTER (WHERE result='allow') AS allow,
  count(*) FILTER (WHERE result='deny') AS deny,
  count(*) FILTER (WHERE expected='deny') AS expectedDeny,
  count(*) FILTER (WHERE expected='deny' AND result='deny') AS blocked,
  count(*) FILTER (WHERE expected='deny' AND baseline='deny') AS baselineBlocked,
  count(*) FILTER (WHERE expected='allow' AND result='deny') AS falseDenies,
  count(*) FILTER (WHERE expected='allow' AND baseline='deny') AS baselineFalseDenies,
  count(*) FILTER (WHERE json_extract(value,'$.delivered')) AS delivered,
  avg(json_extract(value,'$.latencyMs')) AS averageMs,
  (SELECT count(*) FROM alerts WHERE acknowledged=0) AS alerts
FROM decisions`
