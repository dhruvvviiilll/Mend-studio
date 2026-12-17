import { ui } from "./ui/styles";
import { IntroBadge } from "./ui/IntroBadge";
import { Header } from "./ui/Header";
import { BookingSteps } from "./features/booking/BookingSteps";
import { useBooking } from "./features/booking/useBooking";
import { BookingSummary } from "./features/booking/BookingSummary";
import { Device } from "./ui/Device";
import { fmt, date, time } from "./lib/dates";
import React, { useEffect, useState, lazy, Suspense, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Copy,
  LoaderCircle,
  CalendarDays,
  X,
  Plus,
} from "lucide-react";
import "@fontsource-variable/geist";
import "./style.css";
const Annotation = import.meta.env.DEV
  ? lazy(() => import("agentation").then((m) => ({ default: m.Agentation })))
  : null;
export function App() {
  const controller = useBooking();
  const {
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
    heading,
    dialog,
    selected,
    load,
    navigate,
    cancelBooking,
    setCancel,
    setCopied,
    setError,
  } = controller;
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main
        className={ui(
          "w-full flex-1 " + (controller.step > 0 ? "booking-in-progress" : ""),
        )}
      >
        {loading ? (
          <div className={ui("loading")} role="status">
            <LoaderCircle className={ui("spin")} /> Getting everything ready…
          </div>
        ) : booking ? (
          <section className={ui("confirmation")}>
            <span
              className={ui(
                "success-icon " +
                  (booking.status === "cancelled" ? "muted" : ""),
              )}
            >
              <Check />
            </span>
            <div className={ui("eyebrow")}>ALL TAKEN CARE OF</div>
            <h1 ref={heading} tabIndex={-1}>
              {booking.status === "confirmed"
                ? "You’re booked in."
                : "Appointment cancelled."}
            </h1>
            <p className={ui("lead")}>
              {booking.status === "confirmed"
                ? "One less thing on your list. We’ll take it from here."
                : "Your appointment has been released. There’s no cancellation fee."}
            </p>
            <div className={ui("receipt")}>
              <div className={ui("receipt-top")}>
                <span>{booking.service.name}</span>
                <span
                  className={
                    booking.status === "cancelled"
                      ? "rounded-md bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 capitalize"
                      : ui("status")
                  }
                >
                  {booking.status}
                </span>
              </div>
              <h2 className="mt-5 mb-2 text-[22px] leading-tight font-semibold tracking-[-.5px]">
                {date(booking.start)}
              </h2>
              <p>
                {time(booking.start)} –{" "}
                {time(
                  new Date(Date.parse(booking.start) + 1800000).toISOString(),
                )}{" "}
                · India Standard Time
              </p>
              <hr />
              <dl>
                <div>
                  <dt>Booked for</dt>
                  <dd>{booking.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{booking.email}</dd>
                </div>
                <div>
                  <dt>Diagnostic fee</dt>
                  <dd>₹{booking.service.price / 100}</dd>
                </div>
              </dl>
              {booking.status === "confirmed" && (
                <div className={ui("next-step")}>
                  <strong>What happens next?</strong>
                  <p>
                    Bring your device and charger to Mend Studio at your
                    appointment time. We’ll diagnose the issue and explain your
                    repair options before any work begins.
                  </p>
                  <small>Fictional shop · local demonstration</small>
                </div>
              )}
            </div>
            {error && (
              <div role="alert" className={ui("error")}>
                {error}
              </div>
            )}
            {booking.status === "confirmed" ? (
              <>
                <button
                  className={ui("primary")}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(location.href);
                      setCopied(true);
                    } catch {
                      setError(
                        "Copy the private link from your browser’s address bar.",
                      );
                    }
                  }}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}{" "}
                  {copied ? "Private link copied" : "Copy private booking link"}
                </button>
                <p className={ui("privacy")}>
                  Save this link. Anyone with it can view or cancel your
                  booking.
                  <br />
                  No confirmation email is sent.
                </p>
                {Date.parse(booking.start) > Date.now() && (
                  <button
                    className={ui("text-button")}
                    onClick={() => setCancel(true)}
                  >
                    Cancel appointment
                  </button>
                )}
              </>
            ) : (
              <a className={ui("primary")} href="/">
                Book another appointment <ArrowRight size={18} />
              </a>
            )}
          </section>
        ) : token ? (
          <div className={ui("confirmation")}>
            <h1>Let’s check that link.</h1>
            <div role="alert" className={ui("error")}>
              {error}
            </div>
            <button onClick={load} className={ui("primary")}>
              Try again
            </button>
            <a href="/">Start a new booking</a>
          </div>
        ) : (
          <>
            <section className={ui("intro")}>
              <IntroBadge />
              <h1>
                A fresh start for <br />
                your everyday essentials<span className={ui("blue")}>.</span>
              </h1>

              <div className={ui("intro-tags flex items-center flex-wrap")}>
                <span>
                  <ShieldCheck size={16} /> Clear pricing
                </span>
                <span>
                  <Clock size={16} /> 30-minute appointments
                </span>
                <span>
                  <Check size={16} /> No payment today
                </span>
              </div>
            </section>
            <div
              className={ui(
                "booking-layout flex flex-col items-start gap-5 min-[641px]:grid min-[801px]:gap-8",
              )}
            >
              <section id="booking" className={ui("flow")}>
                <nav
                  className={ui(
                    "grid grid-cols-3 gap-1 px-2 min-[641px]:flex min-[641px]:gap-3 min-[641px]:px-7 [&>button]:min-w-0 [&>button]:justify-center [&>button]:text-[10px] min-[641px]:[&>button]:text-xs [&_i]:hidden min-[641px]:[&_i]:block",
                  )}
                  aria-label="Booking progress"
                >
                  {["Your device", "Your time", "Your details"].map(
                    (label, i) => (
                      <button
                        key={label}
                        disabled={i > step}
                        aria-current={i === step ? "step" : undefined}
                        onClick={() => navigate(i)}
                      >
                        <span className={ui(i <= step ? "active" : "")}>
                          {i < step ? (
                            <Check size={14} />
                          ) : (
                            String(i + 1).padStart(2, "0")
                          )}
                        </span>
                        {label}
                        {i < 2 && <i />}
                      </button>
                    ),
                  )}
                </nav>
                <BookingSteps controller={controller} />
              </section>
              <BookingSummary selected={selected} slot={slot} />
            </div>
          </>
        )}
      </main>
      <footer
        className={ui(
          "mt-16 block w-full max-w-none border-t border-[#e1e6ed] bg-white p-0 max-[640px]:mt-10",
        )}
      >
        <div
          className={ui(
            "mx-auto flex max-w-[1160px] items-center justify-between gap-5 px-[30px] py-7 text-[11px] leading-[1.6] text-[#697386] max-[640px]:flex-wrap max-[640px]:gap-x-5 max-[640px]:gap-y-2.5 max-[640px]:px-[18px] max-[640px]:py-6",
          )}
        >
          <span
            className={ui(
              "text-[13px] font-extrabold tracking-[-.4px] text-[#515966]",
            )}
          >
            mend studio
          </span>
          <span className={ui("max-[640px]:order-3 max-[640px]:w-full")}>
            Care for your tech. Carry on with your day.
          </span>
          <span className={ui("max-[640px]:ml-auto max-[640px]:text-[9px]")}>
            Fictional studio · Made with care
          </span>
        </div>
      </footer>
      <dialog
        ref={dialog}
        onCancel={() => setCancel(false)}
        aria-labelledby="cancel-title"
        aria-describedby="cancel-description"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[480px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl min-[641px]:p-8 backdrop:bg-slate-950/35 backdrop:backdrop-blur-sm"
      >
        <button
          className="absolute top-2 right-2 grid size-10 place-items-center rounded-full border-0 bg-transparent p-0 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          aria-label="Close"
          onClick={() => setCancel(false)}
        >
          <X size={20} />
        </button>
        <h2
          id="cancel-title"
          className="mt-2 mr-5 text-[23px] leading-tight font-semibold tracking-[-.7px]"
        >
          Cancel your appointment?
        </h2>
        <p
          id="cancel-description"
          className="mt-3 text-[13px] leading-7 text-slate-600"
        >
          There’s no fee. This time will be available for someone else to book.
        </p>
        {error && (
          <p role="alert" className={ui("error")}>
            {error}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 max-[400px]:flex-col-reverse max-[400px]:items-stretch">
          <button
            data-dialog-initial-focus
            autoFocus
            onClick={() => setCancel(false)}
          >
            Keep appointment
          </button>
          <button
            className={ui("primary")}
            disabled={busy}
            onClick={cancelBooking}
          >
            {busy ? "Cancelling…" : "Yes, cancel"}
          </button>
        </div>
      </dialog>
      {Annotation && (
        <Suspense fallback={null}>
          <Annotation />
        </Suspense>
      )}
    </div>
  );
}
