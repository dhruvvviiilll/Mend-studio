import "dotenv/config";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
export const services = [
  { id: "phone", name: "Phone diagnosis", price: 29900, duration: 30 },
  { id: "laptop", name: "Laptop diagnosis", price: 49900, duration: 30 },
];
export function openDb(path = process.env.DATABASE_PATH || "data/mend.sqlite") {
  mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA busy_timeout=5000;");
  const deadline = Date.now() + 5000;
  while (true) {
    try {
      db.exec("PRAGMA journal_mode=WAL;");
      break;
    } catch (error) {
      if (!String(error).includes("locked") || Date.now() >= deadline) {
        db.close();
        throw error;
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25);
    }
  }
  db.exec(`
 CREATE TABLE IF NOT EXISTS appointments(id INTEGER PRIMARY KEY,start TEXT UNIQUE NOT NULL);
 CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,appointment_id INTEGER NOT NULL REFERENCES appointments(id),service_id TEXT NOT NULL,name TEXT NOT NULL,email TEXT NOT NULL,status TEXT NOT NULL,token_hash TEXT UNIQUE NOT NULL,created TEXT NOT NULL);
 CREATE UNIQUE INDEX IF NOT EXISTS one_booking ON bookings(appointment_id) WHERE status='confirmed';
 CREATE TABLE IF NOT EXISTS retries(key TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,booking_id TEXT NOT NULL,encrypted TEXT NOT NULL);
 `);
  return db;
}
export function seed(db: DatabaseSync) {
  const local = new Date(Date.now() + 330 * 60000);
  const day = Date.UTC(
    local.getUTCFullYear(),
    local.getUTCMonth(),
    local.getUTCDate(),
  );
  db.exec("BEGIN IMMEDIATE");
  try {
    if (db.prepare("SELECT count(*) AS n FROM appointments").get()!.n) {
      db.exec("COMMIT");
      return;
    }
    for (let d = 1; d <= 3; d++)
      for (const hour of [10, 15])
        db.prepare("INSERT INTO appointments(start) VALUES(?)").run(
          new Date(
            day + d * 86400000 + (hour * 60 - 330) * 60000,
          ).toISOString(),
        );
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
