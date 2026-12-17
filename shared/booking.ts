import { z } from "zod";
export const bookingInput = z
  .object({
    serviceId: z.enum(["phone", "laptop"]),
    appointmentId: z.number().int().positive(),
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
  })
  .strict();
export type BookingInput = z.infer<typeof bookingInput>;
export type Service = {
  id: string;
  name: string;
  price: number;
  duration: number;
};
export type Appointment = { id: number; start: string };
export type Booking = {
  id: string;
  name: string;
  email: string;
  status: "confirmed" | "cancelled";
  start: string;
  service: Service;
};
