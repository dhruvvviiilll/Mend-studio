import { bookingInput } from "../../../shared/booking";
import React, { useState, useEffect, useRef } from "react";
import { api } from "../../lib/api";
import type { Service, Appointment, Booking } from "../../../shared/booking";
export function useBooking() {
  const [services, setServices] = useState<Service[]>([]),
    [availabilityState, setAvailabilityState] = useState<
      "loading" | "ready" | "error"
    >("loading"),
    [slots, setSlots] = useState<Appointment[]>([]),
    [step, setStep] = useState(0),
    [service, setService] = useState("phone"),
    [slot, setSlot] = useState<Appointment | null>(null),
    [day, setDay] = useState(""),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [loading, setLoading] = useState(true),
    [booking, setBooking] = useState<Booking | null>(null),
    [token, setToken] = useState(location.hash.slice(1)),
    [cancel, setCancel] = useState(false),
    [copied, setCopied] = useState(false),
    [submitted, setSubmitted] = useState(false);
  const attempt = useRef({ payload: "", key: "" }),
    heading = useRef<HTMLHeadingElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const selected = services.find((s) => s.id === service);
  const refresh = async () => {
    setAvailabilityState("loading");
    setSlot(null);
    setSlots([]);
    try {
      const s: Appointment[] = await api("appointments");
      setSlots(s);
      setDay(s[0]?.start.slice(0, 10) || "");
      setAvailabilityState("ready");
    } catch (error) {
      setAvailabilityState("error");
      throw error;
    }
  };
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      if (token)
        setBooking(
          await api("bookings/private", {
            headers: { Authorization: "Bearer " + token },
          }),
        );
      else {
        setServices(await api("services"));
        await refresh();
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    heading.current?.focus();
  }, [step, booking]);
  useEffect(() => {
    if (cancel) {
      dialog.current?.showModal();
      dialog.current
        ?.querySelector<HTMLButtonElement>("[data-dialog-initial-focus]")
        ?.focus();
    } else dialog.current?.close();
  }, [cancel]);
  const navigate = (s: number) => {
    setError("");
    setStep(s);
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (
      !slot ||
      !slots.some((s) => s.id === slot.id) ||
      !slot.start.startsWith(day)
    ) {
      setError("Choose an available time to continue.");
      setStep(1);
      return;
    }
    if (
      !bookingInput.safeParse({
        serviceId: service,
        appointmentId: slot.id,
        name,
        email,
      }).success
    ) {
      setError(
        "Enter a name of 2–100 characters and a valid email of up to 254 characters.",
      );
      return;
    }
    const payload = JSON.stringify({
      serviceId: service,
      appointmentId: slot.id,
      name: name.trim(),
      email: email.trim(),
    });
    if (attempt.current.payload !== payload)
      attempt.current = { payload, key: crypto.randomUUID() };
    setBusy(true);
    setError("");
    try {
      const result = await api("bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": attempt.current.key,
        },
        body: payload,
      });
      setToken(result.token);
      history.replaceState(null, "", "/booking#" + result.token);
      setBooking(result.booking);
    } catch (e: any) {
      setError(e.message);
      if (e.code === "SLOT_UNAVAILABLE") {
        setStep(1);
        setSlot(null);
        await refresh().catch(() =>
          setError(
            "We couldn’t refresh available times. Please retry availability.",
          ),
        );
      }
    } finally {
      setBusy(false);
    }
  };
  const cancelBooking = async () => {
    setBusy(true);
    setError("");
    try {
      setBooking(
        await api("bookings/private/cancel", {
          method: "POST",
          headers: { Authorization: "Bearer " + token },
        }),
      );
      setCancel(false);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const chooseDay = (value: string) => {
    setDay(value);
    setSlot(null);
  };
  const dates = [...new Set(slots.map((s) => s.start.slice(0, 10)))];
  return {
    services,
    availabilityState,
    slots,
    step,
    service,
    slot,
    day,
    name,
    email,
    error,
    busy,
    loading,
    booking,
    token,
    cancel,
    copied,
    submitted,
    heading,
    dialog,
    selected,
    refresh,
    load,
    navigate,
    submit,
    cancelBooking,
    dates,
    setService,
    setSlot,
    chooseDay,
    setName,
    setEmail,
    setCancel,
    setCopied,
    setError,
  };
}
