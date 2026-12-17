import { ui } from "./styles";
import { Plus } from "lucide-react";
export function Device({ laptop = false }: { laptop?: boolean }) {
  return (
    <div
      className={ui("device-scene " + (laptop ? "laptop-scene" : ""))}
      aria-hidden="true"
    >
      <div className={ui("orb")} />
      {laptop ? (
        <div className={ui("laptop")}>
          <div className={ui("laptop-screen")}>
            <div className={ui("screen-glow")} />
            <Plus />
          </div>
          <div className={ui("keyboard")} />
        </div>
      ) : (
        <div className={ui("phone")}>
          <div className={ui("island")} />
          <div className={ui("screen-glow")} />
          <Plus />
          <div className={ui("home-bar")} />
        </div>
      )}
      <span className={ui("spark spark-one")}>✦</span>
      <span className={ui("spark spark-two")}>+</span>
    </div>
  );
}
