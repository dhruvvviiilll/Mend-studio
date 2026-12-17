import { ui } from "./styles";
import { useEffect, useState } from "react";
import { BorderBeam } from "border-beam";

export function IntroBadge() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <BorderBeam
      className={ui(
        "inline-block max-w-full isolate align-top motion-reduce:before:hidden motion-reduce:after:hidden motion-reduce:[&_[data-beam-bloom]]:hidden",
      )}
      size="sm"
      colorVariant="ocean"
      strength={0.9}
      duration={7}
      staticColors
      active={!reduced}
      borderRadius={999}
    >
      <div
        className={ui(
          "relative flex items-center gap-2 rounded-full border border-[#dfe7f5] bg-white px-3.5 py-2.5 text-[9px] leading-[1.4] font-extrabold tracking-[1.25px] whitespace-nowrap text-brand-dark max-[640px]:gap-[7px] max-[640px]:px-[11px] max-[640px]:py-[9px] max-[640px]:text-[8px] max-[640px]:tracking-[.85px]",
        )}
      >
        <span
          className={ui("size-[5px] rounded-full bg-brand")}
          aria-hidden="true"
        />
        REPAIR, WITHOUT THE RUNAROUND
      </div>
    </BorderBeam>
  );
}
