import { ui } from "../../ui/styles";
import { bookingInput } from "../../../shared/booking";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ShieldCheck,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";
import { Device } from "../../ui/Device";
import { date, fmt, time } from "../../lib/dates";
import type { useBooking } from "./useBooking";
export function BookingSteps({
  controller,
}: {
  controller: ReturnType<typeof useBooking>;
}) {
  const {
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
    booking,
    submitted,
    heading,
    selected,
    refresh,
    load,
    navigate,
    submit,
    dates,
    setService,
    setSlot,
    chooseDay,
    setName,
    setEmail,
    setError,
  } = controller;
  const invalidName = !bookingInput.shape.name.safeParse(name).success;
  const invalidEmail = !bookingInput.shape.email.safeParse(email).success;
  return (
    <div className={ui("step-body")} key={step}>
      <div className={ui("step-heading")}>
        <div>
          <span className={ui("eyebrow")}>
            STEP {String(step + 1).padStart(2, "0")} OF 03
          </span>
          <h2 ref={heading} tabIndex={-1}>
            {
              [
                "What needs a little care?",
                "Find your good time.",
                "Make it yours.",
              ][step]
            }
          </h2>
        </div>
        <span className={ui("small-label")}>
          {
            ["Choose a device", "Asia/Kolkata · IST", "Just the essentials"][
              step
            ]
          }
        </span>
      </div>
      <p className={ui("step-description")}>
        {
          [
            "A proper diagnosis is the first step. Choose your device to get started.",
            "See what’s available before sharing your details. All times are in shop time.",
            "We’ll keep these details with your appointment. No account needed.",
          ][step]
        }
      </p>
      {error && (
        <div className={ui("error")} role="alert">
          {error} {!services.length && <button onClick={load}>Retry</button>}
        </div>
      )}
      {step === 0 && (
        <>
          <div
            className={ui("service-grid grid gap-3.5")}
            role="radiogroup"
            aria-label="Repair service"
            onKeyDown={(e) => {
              if (
                ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(
                  e.key,
                )
              ) {
                e.preventDefault();
                setService(service === "phone" ? "laptop" : "phone");
                (
                  e.currentTarget.querySelectorAll("button")[
                    service === "phone" ? 1 : 0
                  ] as HTMLButtonElement
                ).focus();
              }
            }}
          >
            {services.map((s) => (
              <button
                role="radio"
                aria-checked={service === s.id}
                className={ui(
                  "service-card " + (service === s.id ? "selected" : ""),
                )}
                key={s.id}
                onClick={() => setService(s.id)}
              >
                <span className={ui("radio-dot")}>
                  {service === s.id && <Check size={12} />}
                </span>
                <Device laptop={s.id === "laptop"} />
                <div className={ui("service-content")}>
                  <span className={ui("service-category")}>
                    {s.id === "phone"
                      ? "SMALL DEVICE, BIG PART OF YOUR DAY"
                      : "BACK TO DOING YOUR THING"}
                  </span>
                  <h3>{s.name}</h3>
                  <p>
                    {s.id === "phone"
                      ? "Screen, battery, or something mysterious. We’ll get to the bottom of it."
                      : "Slow starts, strange sounds, or a blank screen. Let’s figure it out."}
                  </p>
                  <div className={ui("price")}>
                    <strong>₹{s.price / 100}</strong>
                    <span> / diagnosis</span>
                    <span className={ui("duration")}>
                      <Clock size={13} />
                      30 min
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className={ui("info-note")}>
            <ShieldCheck size={18} />
            <p>
              <strong>A diagnosis, with no surprises.</strong> This is a fixed
              diagnostic fee. Any repairs are quoted separately, with your
              approval.
            </p>
          </div>
          <div className={ui("flow-bottom flex items-center justify-between")}>
            <span>Good to know. No payment collected online.</span>
            <button
              className={ui("primary")}
              disabled={!selected}
              onClick={() => navigate(1)}
            >
              Find a time <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <div className={ui("date-grid")}>
            {dates.map((d) => (
              <button
                key={d}
                aria-pressed={day === d}
                className={ui(day === d ? "chosen" : "")}
                onClick={() => chooseDay(d)}
              >
                <span>
                  {fmt(slots.find((s) => s.start.startsWith(d))!.start, {
                    weekday: "short",
                  })}
                </span>
                <strong>
                  {fmt(slots.find((s) => s.start.startsWith(d))!.start, {
                    day: "numeric",
                    month: "short",
                  })}
                </strong>
                <small>
                  {slots.filter((s) => s.start.startsWith(d)).length} available
                </small>
              </button>
            ))}
          </div>
          <h3 className={ui("times-label")}>Available appointments</h3>
          <div
            className={ui("time-grid")}
            role="group"
            aria-label="Available times"
          >
            {slots
              .filter((s) => s.start.startsWith(day))
              .map((s) => (
                <button
                  aria-pressed={slot?.id === s.id}
                  className={ui(slot?.id === s.id ? "chosen" : "")}
                  key={s.id}
                  onClick={() => setSlot(s)}
                >
                  <Clock size={16} />
                  {time(s.start)}
                  {slot?.id === s.id && <Check size={15} />}
                </button>
              ))}
          </div>
          {availabilityState === "loading" && (
            <p
              role="status"
              className={ui(
                "flex items-center gap-2 py-6 text-sm text-slate-600",
              )}
            >
              <LoaderCircle className={ui("spin")} size={18} />
              Checking available appointments…
            </p>
          )}
          {!slots.length && availabilityState !== "loading" && (
            <div className={ui("empty")}>
              <CalendarDays />
              <h3>
                {availabilityState === "error"
                  ? "We couldn’t check availability."
                  : "All booked up for now."}
              </h3>
              <p>
                {availabilityState === "error"
                  ? "Your details are safe here. Try checking again."
                  : "No appointments are currently available. Check again soon."}
              </p>
              <button
                onClick={() => {
                  setError("");
                  refresh().catch(() =>
                    setError(
                      "We couldn’t refresh available times. Please retry availability.",
                    ),
                  );
                }}
              >
                Check availability
              </button>
            </div>
          )}
          <div className={ui("selection-feedback")} role="status">
            {slot ? (
              <>
                <Check size={16} /> {date(slot.start)} at {time(slot.start)}{" "}
                selected
              </>
            ) : (
              "Choose a time above to continue."
            )}
          </div>
          <div className={ui("info-note")}>
            <Clock size={18} />
            <p>
              Your time is confirmed when you finish booking. Each appointment
              is just for you and our technician.
            </p>
          </div>
          <div className={ui("flow-bottom flex items-center justify-between")}>
            <button className={ui("text-button")} onClick={() => navigate(0)}>
              <ArrowLeft size={16} /> Back
            </button>
            <button
              className={ui("primary")}
              disabled={!slot}
              onClick={() => navigate(2)}
            >
              Your details <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}
      {step === 2 && (
        <form onSubmit={submit} noValidate aria-busy={busy}>
          {slot && (
            <div className={ui("visit-review")}>
              <div className={ui("visit-review-title")}>
                <CalendarDays size={18} />
                <strong>Your appointment</strong>
                <button type="button" onClick={() => navigate(1)}>
                  Change time
                </button>
              </div>
              <strong>
                {date(slot.start)} · {time(slot.start)} IST
              </strong>
              <span>
                {selected?.name} · 30 minutes · ₹{(selected?.price ?? 0) / 100}
              </span>
            </div>
          )}
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            aria-invalid={submitted && invalidName}
            aria-describedby="name-error"
            placeholder="e.g. Alex Taylor"
          />
          <span id="name-error" className={ui("field-error")}>
            {submitted && invalidName
              ? "Enter a name between 2 and 100 characters."
              : ""}
          </span>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            aria-invalid={submitted && invalidEmail}
            aria-describedby="email-error"
            placeholder="alex@example.com"
          />
          <span id="email-error" className={ui("field-error")}>
            {submitted && invalidEmail ? "Enter a valid email address." : ""}
          </span>
          <div className={ui("info-note")}>
            <ShieldCheck size={18} />
            <p>
              No payment today. You’ll receive a private link here to manage
              your appointment. Keep it safe.
            </p>
          </div>
          <div className={ui("flow-bottom flex items-center justify-between")}>
            <button
              type="button"
              className={ui("text-button")}
              disabled={busy}
              onClick={() => navigate(1)}
            >
              <ArrowLeft size={16} /> Back
            </button>
            <button className={ui("primary")} disabled={busy}>
              {busy ? <LoaderCircle className={ui("spin")} size={17} /> : null}
              {busy ? "Confirming…" : "Confirm appointment"}{" "}
              <ArrowRight size={17} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
