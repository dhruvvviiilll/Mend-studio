import { bookingInput } from "../shared/booking.js";
import { bookingStore } from "./booking/store.js";
import express from "express";
import { z } from "zod";
import { openDb, seed, services } from "./db.js";

export function createApp(path?: string, secret = process.env.TOKEN_SECRET) {
  if (!secret || !/^[a-f0-9]{64}$/i.test(secret))
    throw Error(
      "Set TOKEN_SECRET to 32 random bytes encoded as hex. See .env.example.",
    );
  const db = openDb(path);
  seed(db);
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));
  app.use("/api", (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    res.set("Referrer-Policy", "no-referrer");
    next();
  });
  const store = bookingStore(db, secret);
  const booking = store.get;
  const authorize = (req: express.Request) =>
    store.authorize(req.headers.authorization?.replace(/^Bearer /, ""));
  app.get("/api/services", (_req, res) => res.json(services));
  app.get("/api/appointments", (_req, res) =>
    res.json(
      db
        .prepare(
          "SELECT id,start FROM appointments WHERE start>? AND id NOT IN(SELECT appointment_id FROM bookings WHERE status='confirmed') ORDER BY start",
        )
        .all(new Date().toISOString()),
    ),
  );
  app.post("/api/bookings", (req, res) => {
    const parsed = bookingInput.safeParse(req.body),
      retry = req.get("Idempotency-Key");
    if (
      !parsed.success ||
      !retry ||
      !z.string().uuid().safeParse(retry).success
    ) {
      res.status(400).json({
        code: "VALIDATION",
        message: "Check your name and email, then try again.",
      });
      return;
    }
    try {
      const result = store.create(parsed.data, retry);
      res.status(result.status).json(result.body);
    } catch {
      res.status(503).json({
        message: "We could not confirm your appointment. Please retry.",
      });
    }
  });
  app.get("/api/bookings/private", (req, res) => {
    const id = authorize(req);
    if (!id) {
      res.status(404).json({
        message:
          "This private link could not be found. Check the full link and try again.",
      });
      return;
    }
    res.json(booking(id));
  });
  app.post("/api/bookings/private/cancel", (req, res) => {
    const id = authorize(req);
    if (!id) {
      res
        .status(404)
        .json({ message: "This private link could not be found." });
      return;
    }
    try {
      const result = store.cancel(id);
      res.status(result.status).json(result.body);
    } catch {
      res.status(503).json({ message: "Cancellation failed. Please retry." });
    }
  });
  app.use("/api", (_req, res) =>
    res.status(404).json({ message: "Endpoint not found." }),
  );
  app.use((err: any, _req: any, res: any, _next: any) =>
    res
      .status(400)
      .json({ message: "Invalid request. Please check your details." }),
  );
  return { app, db };
}
