import { ui } from "./styles";
import { Plus, ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header
      className={ui(
        "block h-auto max-w-none m-0 border-b border-[#e8ebf1] bg-white p-0",
      )}
    >
      <div
        className={ui(
          "mx-auto flex min-h-[88px] max-w-[1160px] items-center gap-6 px-[30px] max-[800px]:gap-[18px] max-[640px]:min-h-[72px] max-[640px]:gap-3 max-[640px]:px-[18px]",
        )}
      >
        <a
          href="/"
          className={ui(
            "group inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-lg max-[640px]:gap-2",
          )}
          aria-label="Mend Studio home"
        >
          <span
            className={ui(
              "grid size-[38px] place-items-center rounded-[11px] bg-brand text-white shadow-[inset_0_1px_0_#ffffff40,0_2px_4px_#3074fe15] group-hover:bg-brand-dark max-[640px]:size-[33px] max-[640px]:rounded-[9px]",
            )}
          >
            <Plus size={25} strokeWidth={2.2} />
          </span>
          <span
            className={ui(
              "text-[26px] font-[750] leading-none tracking-[-1.3px] text-[#17181c] max-[640px]:text-[23px]",
            )}
          >
            mend<span className={ui("ml-1 font-[450]")}>studio</span>
            <sup
              className={ui(
                "ml-[3px] align-super text-[9px] font-medium tracking-normal",
              )}
            >
              ®
            </sup>
          </span>
        </a>
        <span
          className={ui(
            "ml-auto flex items-center gap-[7px] whitespace-nowrap text-[11px] text-[#53637c] max-[800px]:hidden",
          )}
        >
          <ShieldCheck className={ui("text-brand-dark")} size={16} />
          <span>No payment today</span>
        </span>
      </div>
    </header>
  );
}
