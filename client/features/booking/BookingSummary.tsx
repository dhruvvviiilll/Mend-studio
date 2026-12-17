import { ui } from "../../ui/styles";
import { Plus, ShieldCheck } from "lucide-react";
import { date, time } from "../../lib/dates";
import type { Service, Appointment } from "../../../shared/booking";
export function BookingSummary({
  selected,
  slot,
}: {
  selected?: Service;
  slot: Appointment | null;
}) {
  return (
    <aside>
      <div className={ui("summary")}>
        <span className={ui("eyebrow")}>A LITTLE PEACE OF MIND</span>
        <h3>Your visit, at a glance.</h3>
        <div className={ui("summary-service")}>
          <span className={ui("summary-icon")}>
            <Plus size={23} />
          </span>
          <div>
            <strong>{selected?.name || "Choose your device"}</strong>
            <p>One device. One dedicated technician.</p>
          </div>
        </div>
        <dl>
          <div>
            <dt>Appointment</dt>
            <dd>{slot ? date(slot.start) : "Your pick, next"}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{slot ? time(slot.start) + " IST" : "30 minutes"}</dd>
          </div>
          <div className={ui("total")}>
            <dt>Diagnostic fee</dt>
            <dd>₹{(selected?.price ?? 0) / 100 || "—"}</dd>
          </div>
        </dl>
        <div className={ui("summary-foot")}>
          <ShieldCheck size={15} />
          <span>
            No upfront payment.
            <br />
            No repairs without your say-so.
          </span>
        </div>
      </div>
     
    </aside>
  );
}
