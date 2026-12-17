import { randomBytes, randomUUID } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { services } from "../db.js";
import { privateLinks, hash } from "../security/private-links.js";
import type { Booking, BookingInput } from "../../shared/booking.js";
export function bookingStore(db: DatabaseSync, secret: string) {
  const { encrypt, decrypt } = privateLinks(secret);
  function transaction<T>(action: () => T): T {
    db.exec("BEGIN IMMEDIATE");
    try {
      const result = action();
      db.exec("COMMIT");
      return result;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  function get(id: string): Booking | undefined {
    const row = db
      .prepare(
        "SELECT b.*,a.start FROM bookings b JOIN appointments a ON a.id=b.appointment_id WHERE b.id=?",
      )
      .get(id);
    if (!row) return;
    return {
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      status: row.status as Booking["status"],
      start: String(row.start),
      service: services.find((s) => s.id === row.service_id)!,
    };
  }
  function authorize(token?: string) {
    return token
      ? (db
          .prepare("SELECT id FROM bookings WHERE token_hash=?")
          .get(hash(token))?.id as string | undefined)
      : undefined;
  }
  function create(input: BookingInput, key: string) {
    return transaction(() => {
      const fingerprint = hash(JSON.stringify(input));
      const prior = db.prepare("SELECT * FROM retries WHERE key=?").get(key);
      if (prior) {
        if (prior.fingerprint !== fingerprint)
          return {
            status: 409,
            body: {
              code: "KEY_REUSED",
              message: "Your details changed. Please submit again.",
            },
          };
        return {
          status: 200,
          body: {
            booking: get(String(prior.booking_id)),
            token: decrypt(String(prior.encrypted)),
          },
        };
      }
      const slot = db
        .prepare(
          "SELECT id FROM appointments WHERE id=? AND start>? AND id NOT IN(SELECT appointment_id FROM bookings WHERE status='confirmed')",
        )
        .get(input.appointmentId, new Date().toISOString());
      if (!slot)
        return {
          status: 409,
          body: {
            code: "SLOT_UNAVAILABLE",
            message:
              "Someone just booked that time. Your details are saved here. Choose another time.",
          },
        };
      const token = randomBytes(32).toString("base64url"),
        id = randomUUID();
      db.prepare("INSERT INTO bookings VALUES(?,?,?,?,?,'confirmed',?,?)").run(
        id,
        input.appointmentId,
        input.serviceId,
        input.name,
        input.email,
        hash(token),
        new Date().toISOString(),
      );
      db.prepare("INSERT INTO retries VALUES(?,?,?,?)").run(
        key,
        fingerprint,
        id,
        encrypt(token),
      );
      return { status: 201, body: { booking: get(id), token } };
    });
  }
  function cancel(id: string) {
    return transaction(() => {
      const saved = get(id)!;
      if (
        saved.status === "confirmed" &&
        saved.start <= new Date().toISOString()
      )
        return {
          status: 409,
          body: {
            message:
              "This appointment has already started and cannot be cancelled online.",
          },
        };
      db.prepare("UPDATE bookings SET status='cancelled' WHERE id=?").run(id);
      return { status: 200, body: get(id) };
    });
  }
  return { get, authorize, create, cancel };
}
